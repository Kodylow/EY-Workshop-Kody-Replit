from playwright.sync_api import sync_playwright
import json, os, re, hashlib, urllib.request

CHROMIUM = "/nix/store/qa9cnw4v5xkxyip6mb9kxqfq1z4x2dx1-chromium-138.0.7204.100/bin/chromium"
TARGET_URL = "https://www.santacruzmartialartsacademy.com/"
OUT = "clone-data"
IMG_DIR = f"{OUT}/public-images"
os.makedirs(IMG_DIR, exist_ok=True)

def wix_original(url):
    m = re.match(r'(https://static\.wixstatic\.com/media/[^/]+)', url)
    return m.group(1) if m else url

def download(url, filepath):
    for ua in ["Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"]*3:
        try:
            req = urllib.request.Request(url, headers={"User-Agent": ua, "Accept": "image/*,*/*"})
            with urllib.request.urlopen(req, timeout=20) as resp:
                data = resp.read()
                if len(data) < 100: continue
                with open(filepath, "wb") as f: f.write(data)
                return True
        except Exception as e:
            err = e
    print("FAIL", url, err)
    return False

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True, executable_path=CHROMIUM, args=["--no-sandbox", "--disable-setuid-sandbox"])
    page = browser.new_page(viewport={"width": 1440, "height": 900})
    page.goto(TARGET_URL, wait_until="domcontentloaded", timeout=60000)
    page.wait_for_timeout(5000)
    for _ in range(25):
        page.evaluate("window.scrollBy(0, 600)")
        page.wait_for_timeout(250)
    page.wait_for_timeout(1500)

    # Full text + structure per known section, incl. cards
    detail = page.evaluate("""
    () => {
      const ids = ['comp-ktawi768','comp-ktawi7692','comp-ktawi76a','comp-kvn08a2t','comp-ktawi76b7','comp-ktawi76c1'];
      const out = {};
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        out[id] = {
          text: el.innerText,
          html_len: el.outerHTML.length,
          imgs: [...el.querySelectorAll('img')].map(im => ({src: im.src, alt: im.alt, w: im.offsetWidth, h: im.offsetHeight,
            parent: (im.closest('[id]')?.id)||''})),
          bgs: [...el.querySelectorAll('*')].filter(e => { const b = getComputedStyle(e).backgroundImage; return b && b.includes('url('); })
            .slice(0,20).map(e => ({id: e.id, bg: getComputedStyle(e).backgroundImage.slice(0,300)}))
        };
      }
      // program cards: each card in the grid section
      const grid = document.getElementById('comp-kvn08a2t');
      if (grid) {
        // find repeating card containers: elements with an h(x) title
        const titles = [...grid.querySelectorAll('h1,h2,h3,h4,h5,h6')];
        out.cards = titles.map(t => {
          const card = t.closest('[data-testid="container-bg"], [id^="comp-"]');
          let root = t; for (let k=0;k<6 && root.parentElement;k++) root = root.parentElement;
          return {title: t.innerText.trim(), cardId: card?.id || ''};
        });
      }
      // hero styles
      const h1 = document.querySelector('h1');
      const hero = document.getElementById('comp-ktawi768');
      out.heroStyles = {
        h1: h1 ? {text: h1.innerText, cs: (()=>{const s=getComputedStyle(h1); return {fontSize:s.fontSize,fontFamily:s.fontFamily,color:s.color,lineHeight:s.lineHeight,textAlign:s.textAlign,fontWeight:s.fontWeight};})()} : null,
      };
      // contact form fields
      const form = document.querySelector('form');
      if (form) {
        out.form = {
          labels: [...form.querySelectorAll('label')].map(l=>l.innerText.trim()),
          placeholders: [...form.querySelectorAll('input,textarea')].map(i=>({ph: i.placeholder, type: i.type, required: i.required})),
          button: form.querySelector('button')?.innerText.trim()
        };
      }
      return out;
    }
    """)
    with open(f"{OUT}/detail.json", "w") as f:
        json.dump(detail, f, indent=2)
    print("detail saved; keys:", list(detail.keys()))

    browser.close()

# Download images from assets.json at original resolution
assets = json.load(open(f"{OUT}/assets.json"))
mapping = {}
for img in assets["images"]:
    src = img["src"]
    if not src or src.startswith("data:"): continue
    orig = wix_original(src)
    ext = re.search(r'\.(png|jpg|jpeg|webp|gif|svg|avif)', orig.lower())
    ext = "." + (ext.group(1) if ext else "jpg")
    h = hashlib.md5(orig.encode()).hexdigest()[:10]
    alt = re.sub(r'[^a-z0-9]+', '-', (img.get("alt") or "img").lower()).strip('-')[:30] or "img"
    fn = f"{alt}-{h}{ext}"
    fp = f"{IMG_DIR}/{fn}"
    if orig in mapping:
        continue
    if download(orig, fp):
        mapping[orig] = fn
        print("OK", fn, os.path.getsize(fp))
for bg in assets["backgroundImages"]:
    m = re.search(r'url\("?([^")]+)"?\)', bg["url"])
    if not m: continue
    src = m.group(1)
    orig = wix_original(src)
    if orig in mapping: continue
    h = hashlib.md5(orig.encode()).hexdigest()[:10]
    fn = f"bg-{h}.jpg"
    if download(orig, f"{IMG_DIR}/{fn}"):
        mapping[orig] = fn
        print("OK bg", fn)
json.dump(mapping, open(f"{OUT}/image-map.json","w"), indent=2)
print("Downloaded:", len(mapping))
