(() => {
  const $ = selector => document.querySelector(selector)
  const all = selector => [...document.querySelectorAll(selector)]
  const root = document.documentElement
  const media = matchMedia('(prefers-color-scheme: dark)')
  const names = {
    zh:'🇨🇳 简体中文', tw:'🇨🇳 繁體中文', bo:'🇨🇳 བོད་ཡིག', en:'🇺🇸 English',
    ja:'🇯🇵 日本語', fr:'🇫🇷 Français', es:'🇪🇸 Español', de:'🇩🇪 Deutsch', ru:'🇷🇺 Русский', ko:'🇰🇷 한국어'
  }
  const themes = ['auto','light','dark']
  function saved(key, choices) {
    try {
      const value = localStorage.getItem('JobsKits.'+key)
      if (choices.includes(value)) return value
      if (key==='theme' && value!==null) localStorage.setItem('JobsKits.theme','auto')
    } catch {}
    return 'auto'
  }
  const prefs = {language:saved('language',Object.keys(names)),theme:saved('theme',themes)}
  function systemLanguage() {
    for (const value of navigator.languages) {
      const code = /^zh-(Hant|TW|HK|MO)/i.test(value) ? 'tw' : value.split('-')[0]
      if (Object.hasOwn(languages,code)) return code
    }
    return 'en'
  }
  let lang, words
  const byId = new Map(catalog.map(p => [p.id,p]))
  const group = key => catalog.filter(p => p.group === key)
  function title(p) {
    if (p.id === 'language') return words.learn
    if (['setup','academic','repair'].includes(p.id)) return words[p.id]
    return p.title
  }
  function node(tag, text, className) {
    const el = document.createElement(tag)
    if (text) el.textContent = text
    if (className) el.className = className
    return el
  }
  function icon(name) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg','svg')
    const use = document.createElementNS(svg.namespaceURI,'use')
    use.setAttribute('href','#'+name)
    svg.setAttribute('aria-hidden','true')
    svg.append(use)
    return svg
  }
  function external(url,label) {
    const a=node('a',label)
    a.href=url
    a.target='_blank'
    a.rel='noopener noreferrer'
    return a
  }
  function projectLinks(p) {
    const links = node('div','','links')
    const local = location.protocol==='file:' && p.local
    if (p.site && (local || (p.published ?? (p.id==='device' || p.id==='docs')))) {
      const site = external(local ? '../../'+local : p.site, local ? words.preview : p.id==='device' ? words.collect : words.site)
      site.append(icon('outside'))
      links.append(site)
    } else if (p.site) {
      const pending = node('span',words.pending)
      pending.title = p.site
      links.append(pending)
    }
    if (p.id==='docs') links.append(external(p.site+'blockchain/',words.blockchain))
    const source = external(p.repo,words.repo)
    source.prepend(icon('code'))
    source.setAttribute('aria-label', title(p)+' · '+words.repo)
    links.append(source)
    return links
  }

  // Original small pixel illustrations, drawn on the same 24-unit grid.
  function illustration(id) {
    const img = node('canvas','','pixel')
    img.setAttribute('aria-hidden','true')
    img.width = img.height = 24
    const ctx = img.getContext('2d')
    function rect(color,x,y,w,h) {
      ctx.fillStyle = color
      ctx.fillRect(x,y,w,h)
    }
    const milk='#f1f7ff', ink='#112041'
    switch(id) {
      case 'tree':
        for (const [i,c] of ['#2450ac','#377cf3','#5faaff'].entries()) {
          rect(c,4,3-i,16,20)
          rect(c,2,5-i,20,16)
          rect(c,1,8-i,22,10)
        }
        rect('#3376e5',3,6,18,12)
        rect(milk,7,6,2,12)
        rect(milk,9,12,5,2)
        rect(milk,13,10,3,2)
        rect(milk,15,7,2,4)
        for(const [x,y] of [[8,6],[8,17],[16,7]]) {
          rect(milk,x-2,y-2,5,5)
          rect(ink,x,y,1,1)
        }
        break
      case 'shell':
        rect('#1f615e',1,4,22,18)
        rect('#8be7cb',1,3,22,17)
        rect('#173a47',2,6,20,13)
        rect('#10263a',3,7,18,11)
        ;['#fe885e','#fff1a1','#26bc86'].forEach((c,i)=>rect(c,3+i*2,4,1,1))
        for (let i=0;i<7;i++) rect('#63fbb2',8-Math.abs(i-3),9+i,2,1)
        rect('#63fbb2',12,14,6,2)
        break
      case 'setup':
        rect('#6045b2',2,5,20,16)
        rect('#c3a2ff',2,4,20,15)
        rect('#8770e2',2,7,20,12)
        rect('#493985',3,7,18,11)
        for (let i=0;i<3;i++) rect('#3e2f78',4+i*2,5,1,1)
        rect('#cfb6ff',10,19,4,3)
        rect('#8264d2',6,22,12,1)
        for(let i=0;i<8;i++) {
          const a=i*Math.PI/4
          rect('#e8dcff',11+Math.round(4*Math.sin(a)),11+Math.round(4*Math.cos(a)),2,2)
        }
        rect('#faf2ff',10,9,4,6)
        rect('#faf2ff',9,10,6,4)
        rect('#7853cd',11,11,2,2)
        break
      case 'python':
        for(const [k,c] of ['#589fec','#ffcf55'].entries()) {
          ctx.save()
          if(k){ctx.translate(24,24);ctx.rotate(Math.PI)}
          rect(c,7,2,10,7)
          rect(c,3,8,14,3)
          rect(c,2,9,4,8)
          rect(c,7,7,6,1)
          rect(ink,7,6,5,1)
          rect(milk,9,3,2,2)
          ctx.restore()
        }
        break
      case 'extension':
        rect('#d5663e',1,6,21,15)
        rect('#ffb44a',1,4,9,4)
        rect('#ffe29a',2,8,20,10)
        rect('#ffb153',2,10,21,10)
        rect('#ffda74',2,10,21,3)
        for(let i=0;i<10;i++) rect(ink,13,10+i,1+Math.min(i,7),1)
        for(let i=0;i<7;i++) rect(milk,14,12+i,1+Math.min(i,5),1)
        rect(milk,17,18,2,3)
        rect(milk,19,21,2,2)
        break
      case 'docs':
        for(let i=0;i<3;i++){
          const y=16-i*6, x=i%2?5:2
          rect(['#397eb7','#ed9c48','#f07b86'][i],x,y,17,6)
          rect(milk,x+3,y+1,14,4)
          rect('#cfbfaa',x+3,y+3,14,1)
          rect('#7c4268',x+1,y+1,1,4)
        }
    }
    return img
  }
  function card(p) {
    const el = node('article','','item')
    el.id=p.id
    const link = external(p.repo)
    const h3 = node('h3',title(p))
    if (p.group==='featured') {
      const colors = {tree:'#5698ff',shell:'#35d59c',setup:'#a589ff',python:'#e9b83b',extension:'#ff9c56',docs:'#f3879b'}
      el.style.setProperty('--tint',colors[p.id])
      h3.prepend(illustration(p.id))
    }
    link.append(h3)
    el.append(link,node('p',p.description[lang] || p.description.en),projectLinks(p))
    return el
  }
  function renderCatalog() {
    $('.cards').replaceChildren(...group('featured').map(card))
    for (const key of ['products','base','tools']) {
      const p = byId.get(key)
      if (p) {
        const link = external(p.repo)
        link.append(node('strong',p.name))
        $('#'+key+' .summary').replaceChildren(link,node('span',p.description[lang] || p.description.en),projectLinks(p))
      }
      $('#'+key+' > .list').replaceChildren(...group(key).map(card))
    }
    $('.nested .list').replaceChildren(...group('learning').map(card))
    $('.shortcuts').replaceChildren(...group('featured').filter(p=>p.id!=='docs').map(p=>{
      const a=node('a',title(p),'shortcut')
      a.href='#'+p.id
      a.append(icon('arrow'))
      return a
    }))
  }
  const dialog=$('dialog')
  const input=$('#query')
  const normalized = value => value.toLowerCase().replace(/[\s._@-]/g,'')
  function search() {
    const q=normalized(input.value)
    const hits=catalog.filter(p=>{
      const collection = ['learning','products'].includes(p.group) ? 'JobsProds' :
        p.group==='base' || p.id==='base' ? 'JobsBaseConfig' : p.id==='docs' ? '' : 'JobsGenesis'
      return [p.name,p.title,title(p),p.repo,p.description[lang],p.description.zh,p.description.en,collection]
        .some(value=>value && normalized(value).includes(q))
    })
    $('.results').replaceChildren(...hits.map(p=>{
      const row=node('a')
      row.href='#'+p.id
      row.append(node('strong',title(p)),node('small',p.description[lang] || p.description.en))
      row.onclick=()=>{
        if(p.group==='learning') $('.nested').open=true
        dialog.close()
        requestAnimationFrame(()=>$('#'+p.id).scrollIntoView())
      }
      return row
    }))
    $('.results').scrollTop=0
    $('.query output').textContent=hits.length+' / '+catalog.length
    $('.empty').hidden=!!hits.length
  }
  function find() {
    closeMenu()
    search()
    dialog.showModal()
    input.focus()
    input.select()
  }
  for (const button of all('.find')) button.onclick=find
  input.oninput=search
  $('.query button').onclick=()=>dialog.close()
  $('.empty').onclick=()=>{input.value='';search();input.focus()}
  dialog.onclick=e=>{if(e.target===dialog) dialog.close()}
  dialog.onkeydown=e=>{
    if(e.key==='Escape' && !e.isComposing) {
      e.preventDefault()
      dialog.close()
      return
    }
    const rows=all('.results a')
    if(e.key==='Enter' && e.target===input && !e.isComposing) rows[0]?.click()
    if(['ArrowDown','ArrowUp'].includes(e.key) && !e.isComposing) {
      e.preventDefault()
      const next=rows.indexOf(e.target)+(e.key==='ArrowDown'?1:-1)
      ;(rows[next] || input).focus()
    }
  }

  let trigger
  function closeMenu(instant=false) {
    if(!trigger)return
    const panel=$('#'+trigger.getAttribute('aria-controls'))
    trigger.setAttribute('aria-expanded','false')
    trigger=null
    if(panel.id==='nav') panel.classList.remove('expanded')
    else {
      panel.classList.add('folded')
      panel.inert=true
      if(instant) panel.hidden=true
      else setTimeout(()=>{if(panel.inert)panel.hidden=true},200)
    }
  }
  for(const button of all('[aria-controls]')){
    button.onclick=()=>{
      const wasOpen=trigger===button
      closeMenu(!wasOpen)
      if(wasOpen)return
      trigger=button
      button.setAttribute('aria-expanded','true')
      const panel=$('#'+button.getAttribute('aria-controls'))
      if(panel.id==='nav') panel.classList.add('expanded')
      else {
        panel.hidden=false
        panel.inert=false
        panel.classList.add('folded')
        panel.getBoundingClientRect()
        panel.classList.remove('folded')
        panel.scrollTop=0
      }
      panel.querySelector('a,button')?.focus({preventScroll:true})
    }
  }
  document.addEventListener('click',e=>{if(!e.target.closest('[aria-controls],.menu'))closeMenu()})
  document.addEventListener('focusin',e=>{if(trigger && e.target!==trigger && !e.target.closest('#'+trigger.getAttribute('aria-controls')))closeMenu(true)})
  document.addEventListener('keydown',e=>{
    if (e.key==='Escape' && trigger) {
      trigger.focus()
      closeMenu()
    } else if(!dialog.open && (e.key==='/' || e.key.toLowerCase()==='k' && (e.ctrlKey || e.metaKey))) {
      e.preventDefault()
      find()
    }
  })
  function menu(key,options) {
    const panel=$('#'+$('#'+key).getAttribute('aria-controls'))
    panel.replaceChildren(...Object.entries(options).map(([value,label])=>{
      const button=node('button',label)
      button.setAttribute('aria-pressed',String(prefs[key]===value))
      button.onclick=()=>{
        prefs[key]=value
        try { localStorage.setItem('JobsKits.'+key,value) } catch {}
        $('#'+key).focus()
        closeMenu()
        if(key==='language') translate()
        else theme()
      }
      return button
    }))
  }
  function theme() {
    const value=prefs.theme
    root.dataset.theme=value
    root.toggleAttribute('data-light', value==='light' || value==='auto' && !media.matches)
    menu('theme',Object.fromEntries(themes.map(mode=>[mode,words[mode]])))
  }
  function translate() {
    lang=prefs.language==='auto' ? systemLanguage() : prefs.language
    words=languages[lang]
    root.lang=lang==='tw' ? 'zh-Hant' : lang==='zh' ? 'zh-Hans' : lang
    document.title='JobsKits · '+words.intro
    for(const el of all('[data-i]')) el.textContent=words[el.dataset.i]
    for(const el of all('[data-label]')){
      el.title=words[el.dataset.label]
      el.setAttribute('aria-label',el.title)
    }
    input.placeholder=words.search
    menu('language',{auto:'🌐 '+words.auto,...names})
    theme()
    renderCatalog()
    if(dialog.open)search()
    measureBars()
    position()
  }
  const anchors=all('nav a')
  const header=$('header')
  const headings=all('section > :is(.heading,h2)')
  const [up,down]=all('aside a')
  // Search results and fragment links must clear both rows, including wrapped translations.
  function measureBars() {
    root.style.setProperty('--header-height',header.offsetHeight+'px')
    for(const heading of headings) {
      heading.parentElement.style.setProperty('--heading-height',heading.offsetHeight+'px')
    }
  }
  function position(){
    const limit=root.scrollHeight-root.clientHeight
    up.hidden=limit<=1 || scrollY<=1
    down.hidden=limit<=1 || limit-scrollY<=1
    const top=header.offsetHeight+24
    const current=anchors.filter(a=>$(a.hash).getBoundingClientRect().top<=top).at(-1) || anchors[0]
    for(const a of anchors) {
      if(a===current) a.setAttribute('aria-current','location')
      else a.removeAttribute('aria-current')
    }
  }
  for(const link of [up,down]) {
    link.onclick=event=>{
      event.preventDefault()
      if(link.hidden)return
      if(location.hash!==link.hash)history.pushState(null,'',link.hash)
      window.scrollTo({top:link===up?0:root.scrollHeight,behavior:'instant'})
      position()
    }
  }
  function reveal() {
    const destination=document.getElementById(location.hash.slice(1))
    const details=destination?.closest('details')
    if(details)details.open=true
    if(destination && location.hash!=='#top')destination.scrollIntoView({behavior:'instant'})
  }
  translate()
  reveal()
  // Chrome may restore the previous scroll offset after a direct fragment reload.
  window.addEventListener('pageshow',event=>{
    if(event.persisted)return
    requestAnimationFrame(()=>{
      if(location.hash)reveal()
      root.classList.add('ready')
    })
  })
  window.addEventListener('hashchange',()=>{
    if (location.hash==='#storage' || byId.get(location.hash.slice(1))?.group==='learning') reveal()
  })
  media.addEventListener('change',theme)
  window.addEventListener('languagechange',()=>{if(prefs.language==='auto')translate()})
  window.addEventListener('scroll',position,{passive:true})
  const barObserver=new ResizeObserver(measureBars)
  barObserver.observe(header)
  for(const heading of headings)barObserver.observe(heading)
  new ResizeObserver(position).observe(document.body)
  window.addEventListener('resize',position)
})()

// Paint the distant landscape once per size change, independently of WebGL.
;(() => {
  const sky = document.querySelector('.sky')
  const ctx = sky.getContext('2d')
  function night() {
    const width=sky.clientWidth, height=sky.clientHeight
    const ratio=Math.min(devicePixelRatio,2)
    sky.width=Math.ceil(width*ratio)
    sky.height=Math.ceil(height*ratio)
    ctx.scale(ratio,ratio)
    let seed=78
    const rand=()=>((seed=seed*16807%2147483647)/2147483647)
    function star(x,y,size,color,alpha) {
      ctx.globalAlpha=alpha
      ctx.fillStyle=color
      ctx.fillRect(x-size/2,y-size/2,size,size)
      if(size<2.5)return
      ctx.fillRect(x-size*1.72,y-size*.2,size*3.44,size*.4)
      ctx.fillRect(x-size*.2,y-size*1.72,size*.4,size*3.44)
      ctx.globalAlpha=alpha*.32
      ctx.fillRect(x-size,y-size,size*2,size*2)
    }
    for(let i=0;i<width*height/2080;i++) {
      const x=rand()*width, y=rand()*height
      const behindText = x<width*.47 && x>width*.06 && y>height*.19 && y<height*.78
      const dim=behindText || width<=760 && y<350
      star(x,y,rand()*1.6+.4,'#aadeff',rand()*(dim?.18:.6)+.09)
    }
    for(const [x,y,size] of [[.044,.54,3.5],[.215,.091,2.7],[.453,.3,3.6],[.44,.79,2.9],[.92,.21,3],[.948,.616,3.6],[.57,.086,2.8],[.32,.888,2.9]]) {
      if(width>760 || x<.1 || x>.9)star(x*width,y*height,size,'#8fffe1',.92)
    }
    ctx.globalAlpha=1
    for(const [x,y,l] of [[.518,.174,101],[.895,.312,57],[.125,.84,58]]) {
      if(width<760 && x<.65)continue
      const sx=x*width,sy=y*height
      const trail=ctx.createLinearGradient(sx,sy,sx+l,sy-l*.46)
      trail.addColorStop(0,'#90e2ffbb')
      trail.addColorStop(1,'#76a4ff00')
      ctx.fillStyle=trail
      ctx.beginPath()
      ctx.moveTo(sx,sy)
      ctx.lineTo(sx+l,sy-l*.46)
      ctx.lineTo(sx,sy+1.5)
      ctx.fill()
    }
    // Several depths of sparse pine silhouettes, on a 3-pixel grid.
    for (const [i,color] of ['#293a61','#182a4a','#0a1020'].entries()){
      ctx.fillStyle=color
      ctx.globalAlpha=i===2 ? 1 : .49
      for(let x=0;x<width;x+=3) {
        const u=x/width
        const rise = .21*Math.pow(Math.abs(2*u-1),4)+.049*Math.cos(13*u+i*1.7)+.027*Math.cos(30*u+i*2)
        const h = Math.max(3,Math.round((rise+.18-i*.075)*Math.min(width*.31,height)/3)*3)
        ctx.fillRect(x,height-h,3,h)
        if(rand()<.12 && h>3 && (u<.58 || u>.88 || i!==2)) {
          const tree=9+Math.floor(rand()*(i+1)*5)*3
          for(let n=0;n<tree;n+=3) {
            const half=Math.floor((n%12+n*.44)/12)*3
            ctx.fillRect(x-half,height-h-tree+n,half*2+3,4)
          }
        }
      }
    }
  }
  new ResizeObserver(night).observe(sky)
})()
