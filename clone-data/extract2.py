from playwright.sync_api import sync_playwright
import json, os, re, hashlib, urllib.request

CHROMIUM = "/nix/store/qa9cnw4v5xkxyip6mb9kxqfq1z4x2dx1-chromium-138.0.7204.100/bin/chromium"
TARGET_URL = "https://www.santacruzmartialartsacademy.com/"
OUT = "clone-data"
os.makedirs(f"{OUT}/screenshots/sections", exist_ok=True)

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True, executable_path=CHROMIUM, args=["--no-sandbox", "--disable-setuid-sandbox"])
    page = browser.new_page(viewport={"width": 1440, "height": 900})
    page.goto(TARGET_URL, wait_until="domcontentloaded", timeout=60000)
    page.wait_for_timeout(5000)
    for _ in range(25):
        page.evaluate("window.scrollBy(0, 600)")
        page.wait_for_timeout(300)
    page.evaluate("window.scrollTo(0, 0)")
    page.wait_for_timeout(2000)

    # Wix sections: direct children of the page grid
    secinfo = page.evaluate("""
    () => {
      const container = document.querySelector('#SITE_PAGES');
      // Wix uses  [data-testid="mesh-container-content"] children or sections
      const sections = [...document.querySelectorAll('#SITE_PAGES section, #SITE_PAGES [data-testid="section"], #SITE_PAGES div[class*="section"]')].filter(s => s.getBoundingClientRect().height > 60);
      // fallback: find comp-level children
      let list = sections.length ? sections : [...container.querySelectorAll(':scope > div > div > div > div')];
      return list.slice(0, 40).map((s, i) => {
        const r = s.getBoundingClientRect();
        const cs = getComputedStyle(s);
        return {
          i, id: s.id, tag: s.tagName.toLowerCase(),
          classes: (s.className||'').toString().slice(0,150),
          top: Math.round(r.top + window.scrollY), h: Math.round(r.height),
          bg: cs.backgroundColor,
          headings: [...s.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(h=>h.innerText.trim()).filter(t=>t).slice(0,8),
          text: (s.innerText||'').slice(0, 600)
        };
      });
    }
    """)
    with open(f"{OUT}/wix-sections.json", "w") as f:
        json.dump(secinfo, f, indent=2)
    for s in secinfo:
        print(s['i'], s['id'], s['top'], s['h'], '|', (s['text'][:80] or '').replace('\n',' / '))

    # Screenshot each section by scrolling+clip
    total_h = page.evaluate("document.body.scrollHeight")
    print("Total page height:", total_h)
    seen = set()
    for s in secinfo:
        if s['h'] < 60: continue
        key = (s['top'], s['h'])
        if key in seen: continue
        seen.add(key)
        try:
            page.evaluate(f"window.scrollTo(0, {max(0, s['top']-100)})")
            page.wait_for_timeout(600)
            el = page.query_selector(f"#{s['id']}" if s['id'] else None)
            if el:
                el.screenshot(path=f"{OUT}/screenshots/sections/sec-{s['i']:02d}-{s['id']}.png")
                print("shot", s['i'], s['id'])
        except Exception as e:
            print("skip", s['i'], e)

    # full page screenshot in chunks (tall page)
    page.evaluate("window.scrollTo(0,0)")
    page.wait_for_timeout(1000)
    n = (total_h // 900) + 1
    for c in range(min(n, 10)):
        page.evaluate(f"window.scrollTo(0, {c*900})")
        page.wait_for_timeout(700)
        page.screenshot(path=f"{OUT}/screenshots/chunk-{c:02d}.png")
    print("chunks:", min(n,10))

    browser.close()
print("DONE")
