from playwright.sync_api import sync_playwright
import json, os, re, hashlib, urllib.request

TARGET_URL = "https://www.santacruzmartialartsacademy.com/"
OUT_DIR = "clone-data"
os.makedirs(f"{OUT_DIR}/screenshots", exist_ok=True)

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True, executable_path="/nix/store/qa9cnw4v5xkxyip6mb9kxqfq1z4x2dx1-chromium-138.0.7204.100/bin/chromium", args=["--no-sandbox", "--disable-setuid-sandbox"])
    page = browser.new_page(viewport={"width": 1440, "height": 900})
    page.goto(TARGET_URL, wait_until="domcontentloaded", timeout=60000)
    page.wait_for_timeout(5000)
    for _ in range(25):
        page.evaluate("window.scrollBy(0, 600)")
        page.wait_for_timeout(300)
    page.evaluate("window.scrollTo(0, 0)")
    page.wait_for_timeout(2000)

    raw_html = page.content()
    with open(f"{OUT_DIR}/raw.html", "w", encoding="utf-8") as f:
        f.write(raw_html)
    print(f"Saved raw.html ({len(raw_html)} chars)")

    page.screenshot(path=f"{OUT_DIR}/screenshots/desktop-full.png", full_page=True)
    page.screenshot(path=f"{OUT_DIR}/screenshots/header.png", clip={"x": 0, "y": 0, "width": 1440, "height": 150})
    print("Screenshots saved")

    inventory = page.evaluate("""
    () => {
      const main = document.querySelector('main') || document.body;
      const allSections = [];
      const header = document.querySelector('header');
      if (header) {
        allSections.push({index: 0, selector: 'header', type: 'header',
          classes: (header.className||'').toString().slice(0,200),
          buttons: [...header.querySelectorAll('button, a[class*="btn"]')].map(b=>b.innerText.trim()).filter(t=>t).slice(0,5),
          imageCount: header.querySelectorAll('img').length,
          textPreview: header.innerText.trim().slice(0,300),
          height: Math.round(header.getBoundingClientRect().height)});
      }
      const children = main === document.body
        ? [...main.children].filter(c => !['HEADER','FOOTER','NAV','SCRIPT','STYLE','NOSCRIPT'].includes(c.tagName))
        : [...main.children];
      children.forEach((child, idx) => {
        const rect = child.getBoundingClientRect();
        if (rect.height < 20) return;
        const cs = getComputedStyle(child);
        if (cs.display === 'none' || cs.visibility === 'hidden') return;
        allSections.push({
          index: idx+1,
          selector: child.id ? '#'+child.id : child.tagName.toLowerCase()+(child.className? '.'+child.className.toString().split(' ')[0]:''),
          classes: (child.className||'').toString().slice(0,200),
          headings: [...child.querySelectorAll('h1,h2,h3,h4,h5')].slice(0,10).map(h=>h.innerText.trim()).filter(t=>t),
          buttons: [...child.querySelectorAll('button,[role="button"],a[class*="btn"],a[class*="button"]')].slice(0,10).map(b=>b.innerText.trim()).filter(t=>t),
          imageCount: child.querySelectorAll('img').length,
          textPreview: (child.innerText||'').slice(0,400),
          bgColor: cs.backgroundColor,
          layout: cs.display + ' ' + (cs.display==='flex'?cs.flexDirection:''),
          height: Math.round(rect.height)});
      });
      const footer = document.querySelector('footer');
      if (footer) {
        allSections.push({index: 999, selector: 'footer', type: 'footer',
          classes: (footer.className||'').toString().slice(0,200),
          imageCount: footer.querySelectorAll('img').length,
          textPreview: footer.innerText.trim().slice(0,500),
          bgColor: getComputedStyle(footer).backgroundColor,
          height: Math.round(footer.getBoundingClientRect().height)});
      }
      return allSections;
    }
    """)
    with open(f"{OUT_DIR}/inventory.json", "w") as f:
        json.dump(inventory, f, indent=2)
    print(f"Inventory: {len(inventory)} sections")

    tokens = page.evaluate("""
    () => {
      const cs = getComputedStyle(document.body);
      function getStyles(el) {
        if (!el) return null;
        const s = getComputedStyle(el);
        return {fontSize:s.fontSize, fontWeight:s.fontWeight, fontFamily:s.fontFamily,
          lineHeight:s.lineHeight, letterSpacing:s.letterSpacing, color:s.color,
          textTransform:s.textTransform, textAlign:s.textAlign, backgroundColor:s.backgroundColor,
          padding:s.padding, borderRadius:s.borderRadius, border:s.border};
      }
      const selfHostedFonts = [];
      try { for (const sheet of document.styleSheets) { try {
        for (const rule of sheet.cssRules) {
          if (rule instanceof CSSFontFaceRule) {
            selfHostedFonts.push({family: rule.style.getPropertyValue('font-family').replace(/['"]/g,''),
              src: rule.style.getPropertyValue('src').slice(0, 500),
              weight: rule.style.getPropertyValue('font-weight')||'400'});
          }
        }} catch(e){} } } catch(e){}
      return {
        body: {bgColor: cs.backgroundColor, textColor: cs.color, fontFamily: cs.fontFamily, fontSize: cs.fontSize},
        h1: getStyles(document.querySelector('h1')),
        h2: getStyles(document.querySelector('h2')),
        h3: getStyles(document.querySelector('h3')),
        button: getStyles(document.querySelector('button, [class*="btn"], a[class*="button"]')),
        googleFonts: [...document.querySelectorAll('link[href*="fonts.googleapis"]')].map(l=>l.href),
        selfHostedFonts,
        title: document.title,
        metaDescription: document.querySelector('meta[name="description"]')?.content || ''
      };
    }
    """)
    with open(f"{OUT_DIR}/tokens.json", "w") as f:
        json.dump(tokens, f, indent=2)
    print("Tokens saved")

    header_info = page.evaluate("""
    () => {
      const header = document.querySelector('header');
      if (!header) return null;
      const logo = header.querySelector('svg, [class*="logo"] img, [class*="logo"] svg, img');
      const logoRect = logo?.getBoundingClientRect();
      const headerRect = header.getBoundingClientRect();
      return {
        logoTag: logo?.tagName,
        logoSrc: logo?.src || null,
        logoPosition: logoRect ? (logoRect.left < headerRect.width/3 ? 'left' : logoRect.left < headerRect.width*2/3 ? 'center':'right') : 'unknown',
        logoRect: logoRect ? {left: Math.round(logoRect.left), w: Math.round(logoRect.width), h: Math.round(logoRect.height)} : null,
        navLinks: [...header.querySelectorAll('nav a, [class*="nav"] a, a')].map(a=>({text:a.innerText.trim(), href:a.getAttribute('href')})).filter(l=>l.text && l.text.length<40).slice(0,20),
        headerBg: getComputedStyle(header).backgroundColor,
        headerPosition: getComputedStyle(header).position,
        headerHeight: Math.round(headerRect.height)
      };
    }
    """)
    with open(f"{OUT_DIR}/header.json", "w") as f:
        json.dump(header_info, f, indent=2)
    print("Header info saved")

    footer_data = page.evaluate("""
    () => {
      const footer = document.querySelector('footer');
      if (!footer) return null;
      return {text: footer.innerText, bgColor: getComputedStyle(footer).backgroundColor,
        links: [...footer.querySelectorAll('a')].map(a=>({text:a.innerText.trim(), href:a.getAttribute('href')})).filter(l=>l.text)};
    }
    """)
    with open(f"{OUT_DIR}/footer.json", "w") as f:
        json.dump(footer_data, f, indent=2)
    print("Footer saved")

    assets = page.evaluate("""
    () => ({
      images: [...document.querySelectorAll('img')].filter(img=>img.src).map(img=>({
        src: img.src, srcset: (img.srcset||'').slice(0,500), alt: img.alt,
        w: img.offsetWidth, h: img.offsetHeight,
        parentClasses: (img.parentElement?.className||'').toString().slice(0,100)})),
      videos: [...document.querySelectorAll('video')].map(v=>({
        src: v.src || v.querySelector('source')?.src, poster: v.poster,
        autoplay: v.autoplay, loop: v.loop, muted: v.muted})).filter(v=>v.src),
      backgroundImages: [...document.querySelectorAll('*')].filter(el=>{
        const bg = getComputedStyle(el).backgroundImage;
        return bg && bg !== 'none' && bg.includes('url(');
      }).slice(0,50).map(el=>({url: getComputedStyle(el).backgroundImage,
        element: el.tagName + (el.className? '.'+el.className.toString().split(' ')[0]:'')})),
      iframes: [...document.querySelectorAll('iframe')].map(f=>({src:f.src, w:f.offsetWidth, h:f.offsetHeight}))
    })
    """)
    with open(f"{OUT_DIR}/assets.json", "w") as f:
        json.dump(assets, f, indent=2)
    print(f"Assets: {len(assets['images'])} images, {len(assets['videos'])} videos, {len(assets['backgroundImages'])} bg images, {len(assets['iframes'])} iframes")

    browser.close()
print("DONE")
