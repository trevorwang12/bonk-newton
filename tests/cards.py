from playwright.sync_api import sync_playwright
import struct
with sync_playwright() as pw:
    b=pw.chromium.launch(channel='chrome')
    p=b.new_page(reduced_motion='reduce',viewport=dict(width=390,height=844))
    p.set_default_timeout(5500)
    p.route('https://plausibleonline.top/**',lambda r:r.abort())
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    url='http://127.0.0.1:4173/'
    p.goto(url+'space-facts/?q=space-1',wait_until='networkidle')
    assert p.locator('details').count()==150
    p.click('button:has-text("Jupiter")')
    p.click('#primary')
    p.click('#skip')
    p.click('#primary')
    for button,name in [('report','score'),('picture','fact')]:
        p.click('#'+button)
        p.wait_for_selector('a[download][href]')
        if name=='score':
            assert '1 correct from 1 guesses. Best streak 1. Skipped 1. Revealed 1.' in p.locator('canvas').get_attribute('aria-label')
        with p.expect_download() as d:
            p.click('a[download]')
        d.value.save_as('preview/'+name+'.png')
        assert struct.unpack('>II',open('preview/'+name+'.png','rb').read(24)[16:24])==(1080,1350)
        p.click('#dismiss')
    p.click('[data-topic=Animals]')
    p.wait_for_url('**/animal-facts/')
    p.click('#primary')
    p.evaluate("""() => {navigator.canShare=({files})=>files[0].type==='image/png';navigator.share=async({files})=>{window.uploaded=files[0].name}}""")
    p.click('#picture')
    p.click('button:text("Share image")')
    assert p.evaluate('window.uploaded').endswith('.png')
    p.click('#dismiss')
    for slug in ['science','space','animal','history']:
        p.goto(url+slug+'-facts/')
        assert p.locator('details').count()==150
        assert p.evaluate('document.body.scrollWidth<=innerWidth')
        for n in range(3):
            p.click('#primary')
            assert slug in p.locator('#content h2').evaluate("""async h=>{let {bank}=await import('/bank.js');return bank.find(x=>x.q===h.textContent).id}""")
            p.click('#primary')
        p.goto(url+slug+'-facts/?q='+('animals' if slug=='animal' else slug)+'-150')
        assert p.locator('#content h2').inner_text()==p.locator('details summary').last.text_content()
        assert p.locator('#set-135').inner_text()=='Questions 136–150'
    assert not errors,errors
    print('PNG, topic filters and native share mock passed')
    b.close()
