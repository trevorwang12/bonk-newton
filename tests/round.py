from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    b=pw.chromium.launch(channel='chrome')
    p=b.new_page(viewport={'width':375,'height':667}, reduced_motion='reduce')
    p.set_default_timeout(5000)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    pending=[]
    p.route('https://plausibleonline.top/**',lambda r:pending.append(r))
    p.goto('http://127.0.0.1:4173/',wait_until='commit')
    p.wait_for_selector('.answers')
    p.evaluate('document.fonts.ready')
    p.screenshot(path='/tmp/bonk-first.png')
    assert p.locator('.answers').bounding_box()['y']+p.locator('.answers').bounding_box()['height']<=667
    p.click('#skip')
    p.click('#primary')
    p.click('#primary')
    for i in range(5):
        p.keyboard.press('1')
        p.wait_for_selector('.right')
        if i<4:p.click('#primary')
    p.wait_for_selector('.result')
    p.screenshot(path='/tmp/bonk-round.png')
    assert p.inner_text('#primary')=='Play again'
    p.click('#report')
    assert 'Skipped 1. Revealed 1.' in p.locator('canvas').get_attribute('aria-label')
    p.click('#dismiss')
    p.click('#primary')
    assert '1 of 5' in p.text_content('#stats')
    assert p.evaluate('plausible.q.map(a=>a[0])')==['Reveal Answer','First Answer','Second Answer','Round Complete','Play Another Round']
    assert pending
    pending[0].abort()
    assert not errors,errors
    print('Round, replay, score, slow analytics, events PASS')
    b.close()
