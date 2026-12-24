// Optional offline browser acceptance. Point the argument at an external Playwright installation.
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const { chromium } = createRequire(import.meta.url)(process.argv[2] ? resolve(process.argv[2]) : 'playwright-core')
const target = new URL('../../官网/index.html',import.meta.url).href
const browser = await chromium.launch({ channel:'chrome', args:['--enable-unsafe-swiftshader'] })
const errors = []
const options = {locale:'zh-CN',colorScheme:'dark',reducedMotion:'reduce',offline:true}
async function open(file,config={}) {
  const page = await browser.newPage({...options,...config})
  page.setDefaultTimeout(7000)
  page.on('pageerror',e=>errors.push(e.message))
  page.on('request',req=>{if(/^https?:/.test(req.url())) errors.push(req.url())})
  await page.goto(file)
  await page.waitForSelector('.cards .item')
  return page
}
async function validate(page) {
  const state = await page.evaluate(()=>{
    const all = selector=>[...document.querySelectorAll(selector)]
    return {
      sections:all('section h2').map(h=>h.textContent),
      nav:all('nav a').slice(1).map(a=>a.textContent),
      clipped:all('body, header, h1, .heading, .item, .links, .summary, .copy, .controls, .bar, .list').filter(el=>el.scrollWidth>el.clientWidth+2).map(el=>el.tagName+el.className),
      pageWidth:document.documentElement.scrollWidth<=innerWidth,
      external:all('a:not([href^="#"])').every(a=>a.target==='_blank' && a.relList.contains('noopener')),
      files:all('a[href^="../../"]').map(a=>a.href),
      ids:all('[id]').map(el=>el.id),
      bad:all('a[href^="#"]').filter(a=>!document.getElementById(a.hash.slice(1))).map(a=>a.hash),
      count:all('.item').length
    }
  })
  assert.deepEqual(state.sections,state.nav)
  assert.equal(state.ids.length,new Set(state.ids).size)
  assert.equal(state.count,51)
  assert(state.pageWidth && state.external)
  assert.deepEqual(state.clipped,[])
  assert.deepEqual(state.bad,[])
  for (const url of state.files) assert(existsSync(fileURLToPath(url)),url)
  return state.files.length
}
async function choose(page,button,index) {
  await page.locator('#'+button).click()
  await page.locator('#'+button+'s button').nth(index).click()
}
try {
  const page = await open(target,{viewport:{width:1366,height:860}})
  await page.waitForSelector('.live canvas')
  console.log('Local sibling sites:',await validate(page))
  const canvas = page.locator('.island canvas')
  const {x,y,width,height}=await canvas.boundingBox()
  // Limit comparisons to the island. Hover and focus styles on the controls are independent.
  const frame = () => page.screenshot({clip:{x,y,width,height:height*.9}})
  const original = await frame()
  await canvas.press('ArrowLeft')
  assert(!(await frame()).equals(original))
  await canvas.press('Home')
  assert((await frame()).equals(original))
  for(const [u,v,id] of [[.44,.31,'base'],[.46,.61,'tools'],[.7,.46,'products'],[.7,.54,'docs']]) {
    await page.mouse.click(x+width*u,y+height*v)
    await page.waitForFunction(()=>location.hash!=="#top" && !!location.hash)
    assert.equal(new URL(page.url()).hash,'#'+id,'island → '+id)
    await page.locator('.brand').first().click()
  }
  await page.mouse.move(x+width*.45,y+height*.38)
  await page.mouse.down()
  await page.mouse.move(x+width*.75,y+height*.39,{steps:4})
  await page.mouse.up()
  assert(!(await frame()).equals(original))
  await page.click('.reset')
  assert((await frame()).equals(original))
  console.log('Three.js raycast, drag, keyboard, reset OK')
  await page.keyboard.press('/')
  await page.fill('#query','unmatchedabcde')
  await page.click('.empty')
  assert.equal(await page.locator('.results a').count(),53)
  for (const [text,id] of [['byPods','pods'],['SourceTree.sh','tree'],['JobsRussianTrainer','russian']]) {
    await page.fill('#query',text)
    await page.press('#query','Enter')
    await page.waitForURL('**#'+id)
    await page.waitForFunction(id=>document.getElementById(id).getBoundingClientRect().top>=60 && document.getElementById(id).getBoundingClientRect().top<innerHeight,id)
    await page.keyboard.press('Control+k')
  }
  await page.keyboard.press('Escape')
  await page.evaluate(()=>localStorage.setItem('JobsKits.theme','glass'))
  await page.reload()
  assert.equal(await page.evaluate(()=>localStorage.getItem('JobsKits.theme')),'auto')
  assert.equal(await page.getAttribute('html','data-theme'),'auto')
  assert.deepEqual(await page.locator('#themes button').allTextContents(),['跟随系统','白天','黑夜'])
  for(const [index,mode] of [[1,'light'],[2,'dark'],[0,'auto']]) {
    await choose(page,'theme',index)
    assert.equal(await page.getAttribute('html','data-theme'),mode)
  }
  await page.emulateMedia({colorScheme:'light'})
  await page.waitForSelector('html[data-light]')
  await choose(page,'theme',2)
  await page.reload()
  assert.equal(await page.getAttribute('html','data-theme'),'dark')
  assert(await page.locator('.nested').evaluate(el=>el.open))
  for(const w of [1366,1024,820,390,320]) {
    await page.setViewportSize({width:w,height:840})
    for(let i=1;i<=10;i++){
      await choose(page,'language',i)
      assert.equal(await page.locator('#themes button').count(),3)
      try {await validate(page)} catch(e) {console.error('viewport',w,'language',i);throw e}
    }
  }
  console.log('Search, deep links, themes, 10 languages × 5 widths OK')
  await choose(page,'language',1)
  for(const id of ['featured','products','base','tools','top']) {
    await page.click('.open-nav')
    await page.click('nav a[href="#'+id+'"]')
    const top=await page.locator('#'+id).evaluate(el=>el.getBoundingClientRect().top)
    assert(id==='top'?Math.abs(top)<1:top>=48 && top<=154,id+' top '+top)
  }
  await page.click('aside [href="#bottom"]')
  await page.waitForSelector('aside [href="#bottom"]',{state:'hidden'})
  await page.click('aside [href="#top"]')
  await page.waitForSelector('aside [href="#top"]',{state:'hidden'})
  await canvas.evaluate(el=>el.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext())
  await page.waitForSelector('.preview')
  await page.close()
  const touch=await open(target,{hasTouch:true,isMobile:true,viewport:{width:390,height:844}})
  const surface=touch.locator('.live canvas')
  const b=await surface.boundingBox()
  const before=await surface.screenshot()
  const cdp=await touch.context().newCDPSession(touch)
  for (const [type,u] of [['touchStart',.4],['touchMove',.6],['touchMove',.76],['touchEnd',0]]) {
    await cdp.send('Input.dispatchTouchEvent',{type,touchPoints:u?[{x:b.x+b.width*u,y:b.y+b.height*.4}]:[]})
  }
  assert(!(await surface.screenshot()).equals(before))
  await touch.tap('.reset')
  await touch.touchscreen.tap(b.x+b.width*.45,b.y+b.height*.34)
  await touch.waitForURL('**#base')
  await touch.close()
  const fallback=await browser.newPage(options)
  await fallback.addInitScript(()=>{
    const fn=HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext=function(type,...args){return type==='webgl2'?null:fn.call(this,type,...args)}
  })
  await fallback.goto(target+'#setup')
  await fallback.waitForSelector('.preview')
  assert(await fallback.locator('#setup').isVisible())
  await validate(fallback)
  await fallback.close()
  assert.deepEqual(errors,[])
  console.log('Touch, menu, jump controls, static fallback, offline OK')
} finally {
  await browser.close()
}
