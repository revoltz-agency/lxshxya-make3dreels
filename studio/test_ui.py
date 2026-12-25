from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='C:/Program Files/Google/Chrome/Application/chrome.exe',args=['--enable-webgl','--use-angle=d3d11','--enable-unsafe-swiftshader'])
    page=browser.new_page(viewport={'width':1360,'height':850})
    page.on('pageerror',lambda e: print(e,flush=True))
    page.on('console',lambda m:print(m.text[:200],flush=True) if m.type=='error' else None)
    page.set_default_timeout(10000)
    page.goto('http://127.0.0.1:7864/')
    page.wait_for_selector('.scene')
    page.screenshot(path='studio/data/ui.jpg')
    assert page.input_value('#prop')=='telescope'
    page.click('#paste')
    page.fill('dialog textarea','Rain fell upward.\nThe clouds filled up.\nHe chased a drop.\nThe clock stopped.\nWhat happens next?')
    page.get_by_text('Create storyboard').click()
    page.select_option('#voice','am_fenrir')
    page.locator('#speed').evaluate("e=>{e.value='.95';e.dispatchEvent(new Event('input'))}")
    page.click('#add')
    page.fill('#text','The sailor waved!')
    page.click('#del')
    page.click('#up')
    page.click('#down')
    page.click('#listen')
    page.wait_for_function("document.querySelector('#listen').inert===false",timeout=90000)
    print(page.inner_text('#status'),flush=True)
    page.wait_for_timeout(1400)
    print(page.inner_text('#clock'),flush=True)
    page.click('#render')
    page.get_by_text('Score five hooks').click()
    page.get_by_text('Approve opening & render').click()
    page.wait_for_function("document.querySelector('#listen').inert===false",timeout=240000)
    print(page.inner_text('#status'),flush=True)
    print(page.get_attribute('#status a','href'),flush=True)
    page.click('#history')
    assert page.locator('#body a').count()>=2
    page.click('#close')
    page.reload()
    page.wait_for_selector('.scene')
    assert page.input_value('#voice')=='am_fenrir'
    assert page.locator('.scene').count()==5
    browser.close()

