from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome')
 p=b.new_page(permissions=['clipboard-write','clipboard-read'],viewport={'width':1440,'height':900})
 p.route('https://plausibleonline.top/**',lambda r:r.abort())
 err=[]
 p.on('pageerror',lambda e:err.append(str(e)))
 p.set_default_timeout(4000)
 base='http://127.0.0.1:4173/'
 p.add_init_script("Object.defineProperty(navigator,'share',{value:undefined})")
 p.goto(base,wait_until='networkidle')
 print(p.locator('header').count(),p.locator('.panel').bounding_box())
 p.screenshot(path='/tmp/fullb.png',full_page=True)
 def click(s):p.locator(s).click()
 def wait(s):p.wait_for_selector(s)
 click('button:has-text("Jupiter")')
 wait('.right');assert '1/1' in p.inner_text('#stats')
 click('#primary');click('#skip');click('#apple');wait('.right')
 click('#share');wait('#share:has-text("Copied")');assert '?q=' in p.evaluate('navigator.clipboard.readText()')
 for w in [320,375,390,768,1024,1280]:
  p.set_viewport_size({'width':w,'height':800})
  for t in ['Science','Animals','History','Space']:
   click('[data-topic="'+t+'"]')
   assert p.evaluate('document.body.scrollWidth<=innerWidth'),w
 p.set_viewport_size({'width':390,'height':844})
 click('#daily');click('#apple');wait('.right');p.reload();wait('.right');click('#primary')
 click('#help');wait('dialog');click('#dismiss')
 click('nav a[href="/random-fact-generator/"]')
 a=p.inner_text('#content h2');click('#primary');p.wait_for_function('old=>document.querySelector("#content h2").innerText!==old',arg=a)
 click('nav a[href="/fun-facts-for-work/"]');click('#share');wait('#share:has-text("Copied")')
 assert 'https' in p.evaluate('navigator.clipboard.readText()')
 p.goto(base+'?q=space-1');click('button:has-text("Venus")');wait('.wrong')
 assert not err,err
 print('PASS')
 b.close()
