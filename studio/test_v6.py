"""Smoke test against a running loopback Studio. Run from studio/."""
from playwright.sync_api import sync_playwright
import os
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('BROWSER_EXE','C:/Program Files/Google/Chrome/Application/chrome.exe'),args=['--enable-webgl','--use-angle=d3d11','--enable-unsafe-swiftshader'])
    page=browser.new_page(viewport={'width':1380,'height':890})
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.set_default_timeout(10000)
    page.goto('http://127.0.0.1:7864/')
    page.wait_for_selector('.scene')
    page.click('#projects')
    page.get_by_text('Open V6 demo',exact=False).click()
    page.wait_for_function("document.querySelector('#title').value==='The July Snow'")
    page.screenshot(path='data/v6.jpg')
    for mode,width in [('Performance',360),('Standard',540),('Cinematic',540),('Draft',216)]:
        page.select_option('#mode',mode)
        assert page.locator('#preview').evaluate('c=>c.width')==width
    page.select_option('#environment','Snowmill')
    page.select_option('#prop','key')
    page.select_option('#action','Jump')
    page.select_option('#actor','Gardener')
    page.reload()
    page.wait_for_selector('.scene')
    assert page.input_value('#mode')=='Draft' and page.input_value('#prop')=='key'
    print(page.evaluate("""async ()=>{
      const {choices,props}=await (await fetch('/options')).json()
      const draw=window.makeFilm(document.createElement('canvas'),144)
      let cases=0
      const scene={world:'Forest',actor:'Explorer',prop:'none',action:'Tell',camera:'Wide'}
      for(const [k,options] of Object.entries({...choices,prop:props})){
        for(const value of options){
          draw({scenes:[{...scene,[k]:value}]},[{duration:3,words:[]}],.77)
          cases++
        }
      }
      return cases
    }"""))
    print(errors)
    assert not errors
    browser.close()
