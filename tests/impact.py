from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome')
    page=browser.new_page()
    page.route('https://plausibleonline.top/**',lambda r:r.abort())
    page.set_default_timeout(4000)
    base='http://127.0.0.1:4173/'
    for w,h in [(1440,900),(390,844),(320,568),(768,900),(1024,800)]:
        page.set_viewport_size(dict(width=w,height=h))
        page.goto(base+'?q=space-1',wait_until='networkidle')
        page.click('button:has-text("Venus")')
        page.wait_for_selector('.hit #quip')
        assert 'Wrong' in page.inner_text('#quip')
        page.wait_for_selector('.hit',state='detached')
        bubble=page.locator('#quip').bounding_box()
        card=page.locator('.panel').bounding_box()
        print(w,bubble)
        assert bubble['x']+bubble['width']<=w and bubble['y']>=0
        assert bubble['x']+bubble['width']<card['x'] or bubble['y']+bubble['height']<card['y']
        if w in [1440,390]:page.screenshot(path=f'preview/reaction-{w}.png',full_page=True)
        page.click('#primary')
        assert not page.inner_text('#quip')
    page.emulate_media(reduced_motion='reduce')
    page.goto(base+'?q=space-1')
    page.click('#sound')
    page.click('button:has-text("Jupiter")')
    assert 'Right!' in page.inner_text('#quip')
    for n in range(4):
        page.click('#primary')
        page.click('#primary')
    assert 'whole tree' in page.inner_text('#quip')
    browser.close()
