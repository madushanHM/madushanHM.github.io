from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    page = browser.new_page(reduced_motion='reduce')
    page.on('pageerror', lambda error: print(error))
    page.goto('http://localhost:5173',wait_until='networkidle')
    page.wait_for_selector('h1',timeout=5000)
    page.pdf(path='public/Hirusha-Madhushan-CV.pdf',prefer_css_page_size=True)
    for width in [1440,820,390,320]:
        page.set_viewport_size({'width':width,'height':900})
        page.screenshot(path=f'/tmp/{width}.png')
        assert page.evaluate('document.body.scrollWidth')<=width
        if width<790:
            page.click('button')
        page.click('nav a[href="#projects"]')
        assert page.url.endswith('#projects')
        page.click('.logo')
    browser.close()
