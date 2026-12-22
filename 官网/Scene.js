// A miniature developer's desk. The four objects are shortcuts to the four shelves below.
(() => {
  const stage = document.querySelector('.island')
  const canvas = stage.querySelector('canvas')
  if (!window.Island3D) return
  const T = Island3D
  const scene = new T.Scene()
  const camera = new T.OrthographicCamera(-6, 6, 5, -5, .1, 80)
  camera.position.set(8, 7.9, 17)
  camera.lookAt(0, .6, 0)
  let renderer
  try {
    const context = canvas.getContext('webgl2', { alpha: true, antialias: true })
    if (!context) return
    renderer = new T.WebGLRenderer({ canvas, context, alpha: true, antialias: true })
  } catch { return }

  const world = new T.Group()
  scene.add(world, new T.HemisphereLight(0xc2e2ff, 0x916caf, 1.46))
  function light(x, y, z, color, power) {
    const sun = new T.DirectionalLight(color, power)
    sun.position.set(x, y, z)
    scene.add(sun)
  }
  light(-5, 8, 4, 0xffe2b2, 2.25)
  light(1, 4, -6, 0x7feeff, 3.1)
  light(4, 1, 0, 0x9281ff, .7)

  let seed = 132
  function random() {
    seed = (1664525 * seed + 1013904223) >>> 0
    return seed / 4294967296
  }
  const pick = items => items[Math.floor(random() * items.length)]
  const pi = Math.PI
  const cube = new T.BoxGeometry()
  const stone = new T.DodecahedronGeometry(1)
  const fir = new T.ConeGeometry(1, 1, 7)
  const pebble = new T.SphereGeometry(1, 18, 12)
  const barrel = new T.CylinderGeometry(1, 1, 1, 24)
  const surface = new T.MeshStandardMaterial({ roughness: .85 })
  const lit = new T.MeshBasicMaterial()
  const pieces = []
  const transform = new T.Object3D()
  let section = ''
  // Batch the hundreds of small leaves, keys, blocks and lights by geometry and target.
  function part(shape, color, x, y, z, w, h, d, tilt = 0, turn = 0, roll = 0, bright = false) {
    transform.position.set(x, y, z)
    transform.scale.set(w, h, d)
    transform.rotation.set(tilt, turn, roll)
    transform.updateMatrix()
    const material = bright ? lit : surface
    let batch = pieces.find(set => set.shape === shape && set.material === material && set.section === section)
    if (!batch) {
      batch = { shape, material, section, instances: [] }
      pieces.push(batch)
    }
    batch.instances.push([transform.matrix.clone(), new T.Color(color)])
  }
  const box = (...args) => part(cube, ...args)
  function round(color, x, y, z, w, h, d, r, tilt = 0, turn = 0) {
    part(new T.RoundedBoxGeometry(w, h, d, 3, r), color, x, y, z, 1, 1, 1, tilt, turn)
  }
  function texture(draw, w = 128, h = w) {
    const sheet = document.createElement('canvas')
    sheet.width = w
    sheet.height = h
    draw(sheet.getContext('2d'))
    const map = new T.CanvasTexture(sheet)
    map.colorSpace = T.SRGBColorSpace
    return map
  }
  const haze = texture(ctx => {
    const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
    gradient.addColorStop(0, 'white')
    gradient.addColorStop(.32, 'rgba(255,255,255,.48)')
    gradient.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 128, 128)
  })
  function glow(x, y, z, size, color, opacity) {
    const halo = new T.Sprite(new T.SpriteMaterial({ map: haze, color, opacity, transparent: true, depthWrite: false }))
    halo.scale.setScalar(size)
    halo.position.set(x, y, z)
    world.add(halo)
    return halo
  }
  function shade(x, z, width, depth, altitude = .026) {
    const shadow = new T.Mesh(new T.PlaneGeometry(width, depth), new T.MeshBasicMaterial({
      map: haze, color: 0x0c102e, opacity: .85, transparent: true, depthWrite: false
    }))
    shadow.position.set(x, altitude, z)
    shadow.rotation.x = -pi / 2
    world.add(shadow)
  }
  // Basalt columns with a moss cap. Leave a channel for the waterfall.
  const falls = []
  for (let i = -5; i <= 5; i++) {
    for (let j = -4; j <= 4; j++) {
      const radius = Math.hypot(i / 5.65, j / 4.95)
      if (radius > 1.055) continue
      const x = i * .7
      const z = j * .7
      const water = (i === -3 || i === -2) && j >= 0
      const edge = radius > .84
      const bottom = .76 + (1.06 - radius) * 2.22 + random() * .97
      const top = water ? -.135 : edge && random() > .53 ? .13 + random() * .1 : 0
      const crust = .18 + random() * .14
      const basalt = pick(['#262746','#393961','#3b4169','#474870','#252b51','#394368'])
      box(basalt, x, (top - bottom) / 2, z, .697, bottom + top - .05, .697)
      box(pick(['#575279','#634e69','#57506a']), x, top - .38, z, .709, .37 + random() * .32, .71)
      box(water ? '#2098bb' : pick(['#3a966b','#45966c','#4ca773','#38866a','#52a972']),
        x, top - crust / 2, z, .706, crust, .706)
      if (water) {
        for (let n = 0; n < 4; n++) {
          const xx = x - .26 + n * .175
          const tint = pick(['#56edec','#227aa8','#29badd','#73ece5'])
          box(tint, xx, top + .008, z, .175, .03, .705, 0, 0, 0, true)
          if (j === 4) {
            const length = 1.27 + random() * 1.21
            box(tint, xx, top - length / 2, z + .37, .175, length, .115, 0, 0, 0, true)
            falls.push({ x: xx, z: z + .438, length })
          }
        }
      } else if (edge || (Math.abs(i) > 2 && j >= 2)) {
        for (let k = 0; k < 6; k++) {
          const xx = x + (random() - .5) * .6
          const zz = z + (random() - .5) * .6
          const h = .07 + random() * .26
          box(pick(['#87c541','#2c7558','#4eae68','#97d45b']), xx, top + h / 2, zz, .054, h, .055, .22, 0, random() - .5)
          if (random() < .22) box(pick(['#ffcc62','#ff8069','#ffffaa']), xx, top + h, zz, .09, .085, .09)
        }
      }
      if (edge && random() < .45) {
        const size = .08 + random() * .25
        part(stone, '#66718b', x, top + .06, z, size, size * .87, size, 0, random(), random())
      }
    }
  }
  for (let i = 0; i < 32; i++) {
    const size = .045 + random() * .16
    const angle = random() * pi * 2
    const r = 4.2 + random() * 1.25
    box(pick(['#4a568c','#605489','#287372','#375579']), Math.sin(angle) * r, random() * 3 - 2.6,
      Math.cos(angle) * r * .86, size, size, size, .45, angle, .23)
  }
  // Dripping moss and mineral deposits along the cliff face.
  for (let i=0; i<48; i++) {
    const a = i*2*pi/48
    let x, z, r = 5.9
    do {
      x = Math.round(Math.sin(a)*r)
      z = Math.round(Math.cos(a)*r*.875)
      r -= .08
    } while (Math.hypot(x/5.65,z/4.95)>1.055)
    if ((x === -3 || x === -2) && z > 0) continue
    const h = random()*.41 + .22
    if (Math.abs(z)>=3) {
      const xx=x*.7+.42*(random()-.5), zz=z*.7+Math.sign(z)*.372
      box('#27735a',xx,-h/2,zz,.15,h,.09)
      box('#36935e',xx+.096,-h*.65,zz,.11,.15,.12)
      if(i%3===0) box('#47d0ca',xx,-h-.38,zz,.093,.16,.115,.24,.46,.6,true)
    } else {
      box('#256a59',x*.7+Math.sign(x)*.37,-h/2,z*.7,.09,h,.14)
    }
  }
  // Conifers and warm path lights.
  function pine(x, z, h) {
    shade(x, z, h * .7, h * .52)
    part(barrel, '#613d4a', x, h * .2, z, .042 * h, h * .4, .042 * h)
    const tones = pick([['#125353','#177269','#239877','#59bf85'],['#143d4a','#135054','#14756b','#35a77c']])
    tones.forEach((c, k) => {
      const width = h * (.23 - k * .035)
      part(fir, c, x, h * (.38 + .15 * k), z, width, h * .41, width, 0, k * .5)
    })
  }
  for (const args of [[-3.34,-.98,2.67],[-2.9,-1.82,3.57],[-2.2,-2.28,2.28],[-3.5,.3,1.55],
    [1.73,-2.44,2.9],[2.45,-1.85,3.82],[3.02,-1.1,2.25],[3.4,-.36,1.62],[3.43,.6,.84],[-3.04,1.42,1.05]]) pine(...args)
  for (const [x, z] of [[-2.91,1.88],[2.85,1.81],[3.5,.02],[-3.53,.87]]) {
    box('#39283d', x,.48,z,.105,.96,.105)
    box('#ffda78', x,.98,z,.21,.25,.21,0,0,0,true)
    box('#583c40', x,1.15,z,.32,.09,.32)
    glow(x,1,z,1.4,'#ffab22',.49)
  }
  for (const [x,z] of [[-2,2.56],[-1.69,1.9],[-2.19,2.16],[-1.49,2.77]]) {
    box('#a8fff5',x,-.085,z,.22,.014,.048,0,0,0,true)
  }
  // A late-80s terminal, with a curved glass screen and a pixel phosphor prompt.
  section = 'base'
  shade(.08, .14, 6.6, 4.6)
  round('#433c52', 0,.15,-.22, 3.15,.31,2.18,.09)
  round('#bfae96', 0,.32,-.22, 3.42,.3,2.38,.12)
  round('#af9f90', 0,1.96,-.78,3.2,2.93,2.08,.31)
  round('#d9c9aa', 0,2.01,-.19,3.72,3.25,1.88,.245)
  round('#958675', 0,2.23,.723,3.24,2.29,.2,.099)
  round('#292c3e', 0,2.23,.81,3.10,2.15,.18,.088)
  round('#0c2634', 0,2.23,.865,2.95,2.02,.18,.09)
  const display = texture(ctx => {
    const bg = ctx.createRadialGradient(256,150,0,256,162,302)
    bg.addColorStop(0,'#116257')
    bg.addColorStop(1,'#061427')
    ctx.fillStyle = bg
    ctx.fillRect(0,0,512,336)
    ctx.fillStyle = '#a1ffcc'
    ctx.shadowColor = '#12ff96'
    ctx.shadowBlur = 22
    for (let i = 0; i < 7; i++) ctx.fillRect(191 - Math.abs(3 - i) * 18,92 + 21 * i,43,22)
    ctx.fillRect(260,211,103,24)
    ctx.fillStyle = 'rgba(1,16,46,.22)'
    for (let i = 0; i < 336; i += 4) ctx.fillRect(0,i,512,2)
  },512,336)
  const screen = new T.Mesh(new T.PlaneGeometry(2.77,1.83),new T.MeshBasicMaterial({map:display}))
  screen.position.set(0,2.23,.958)
  screen.userData.section = section
  world.add(screen)
  for (let i = 0; i < 12; i++) box('#534758',1.865,2.37,-.89 + .112*i,.018,.81,.057)
  for (let i = 0; i < 9; i++) box('#625965',-1.39 + i*.11,.766,.76,.05,.176,.026)
  for (let i = 0; i < 4; i++) box(['#5187b3','#61b785','#fbc653','#f37752'][i],-1.26 + i*.096,3.495,.75,.097,.083,.039)
  box('#5b5053',.76,.83,.752,1.11,.121,.06)
  box('#534a4b',1.138,.687,.759,.3,.081,.047)
  box('#6bffb0',.145,.828,.782,.105,.076,.04,0,0,0,true)
  glow(.145,.83,.825,.38,'#4aff92',.73)
  // Keyboard.
  section = 'tools'
  shade(.32, 1.996, 4.6, 1.94)
  round('#605969',.35,.145,2.06,3.07,.235,1.06,.08,.11)
  round('#e4d0ad',.35,.238,2.06,3.12,.18,1.06,.072,.11)
  for (let row=0; row < 4; row++) {
    for (let col=0; col < 13; col++) {
      const space = row === 3 && col >= 3 && col <= 9
      if (space && col !== 6) continue
      const c = (row === 0 && col === 0) || (row === 2 && col === 12) ? '#e86942'
        : col > 10 || row === 3 && !space ? '#6b7984' : '#faf1c8'
      box(c,.35 + (col-6)*.22,.42 - row*.027,1.71 + row*.226,space ? 1.51 : .188,.151,.173,.11)
    }
  }
  // Manuals stacked just behind the cup.
  section = 'docs'
  shade(2.55,.11,2.32,2.34)
  for (let i=0;i<3;i++) {
    const tint = ['#a83646','#374983','#d59139'][i]
    const angle = [.17,-.13,.065][i]
    const h = .15 + .294*i
    box('#eee0bc',2.59,h,.24,1.11,.21,1.25,0,angle)
    for (const d of [-1,1]) box(tint,2.59,h + d*.126,.24,1.19,.058,1.32,0,angle)
    box(tint,2.59+.55*Math.cos(angle),h,.24-.55*Math.sin(angle),.106,.25,1.32,0,angle)
  }
  section = 'products'
  const cup = [2.53,1.42,.32]
  part(barrel,'#d55334', ...cup, .357,.81,.357)
  part(barrel,'#ffe0b1', 2.53,1.83,.32,.36,.048,.36)
  part(barrel,'#412332', 2.53,1.861,.32,.306,.024,.306)
  part(new T.TorusGeometry(.235,.068,8,24),'#d55334',2.93,1.46,.32,1,1,1)
  box('#ffdda3',2.53,1.45,.677,.22,.058,.025)
  box('#ffdda3',2.53,1.45,.677,.058,.22,.025)
  for (const set of pieces) {
    const mesh = new T.InstancedMesh(set.shape, set.material, set.instances.length)
    mesh.userData.section = set.section
    set.instances.forEach(([matrix, color], i) => {
      mesh.setMatrixAt(i, matrix)
      mesh.setColorAt(i, color)
    })
    world.add(mesh)
  }
  for(const [x,y,z] of [[-2.85,1.06,1.93],[2.86,1.08,1.86],[.08,1.9,1.56]]) {
    const lamp = new T.PointLight(y>1.5 ? 0x27ffd3 : 0xff9426, y>1.5 ? 1.1 : 3.9, 3.6)
    lamp.position.set(x,y,z)
    world.add(lamp)
  }
  const droplets = falls.map(({x,z,length},i) => {
    const line = new T.Mesh(cube,new T.MeshBasicMaterial({ color:'#c0ffff' }))
    line.scale.set(.042,.105 + random() * .27,.02)
    line.position.set(x,0,z)
    world.add(line)
    return { line, length, offset:i*.344 }
  })
  const steam = Array.from({length: 5}, () => glow(2.53,2,.32,.29,'#e2fbff',.42))
  const motes = Array.from({length: 17}, () => {
    const angle = random()*pi*2
    const dot = glow(Math.sin(angle)*4.54,random()*3.65+.23,Math.cos(angle)*3.7,.105,'#ffff86',1)
    return { dot, y: dot.position.y }
  })

  const ray = new T.Raycaster()
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const tip = stage.querySelector('output')
  let yaw = 0, pitch = 0, visible = false, lost = false, request = 0, last = 0, t = 0
  let drag = null
  function updateSize() {
    const {clientWidth:w,clientHeight:h} = canvas
    if (!w || !h) return
    const view = Math.max(9.25, 11.5 * h/w)
    camera.top = view/2
    camera.bottom = -camera.top
    camera.right = view*w/h/2
    camera.left = -camera.right
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio))
    renderer.setSize(w,h,false)
    refresh()
  }
  function render(now) {
    request = 0
    if (!visible || document.hidden || lost) return
    if (!motion.matches) t += Math.min(.1, (now-last)/1000)
    last = now
    world.rotation.set(pitch,yaw,0)
    world.position.y = .077*Math.sin(t*1.47)
    for (const {line,length,offset} of droplets) line.position.y = -.27 - (t*1.05+offset)%1 * (length+.2)
    steam.forEach((sprite,i) => {
      const p = (t*.51 + i*.19)%1
      sprite.position.set(2.56+.085*Math.sin(p*9),1.92+p*.92,.32)
      sprite.material.opacity = .48 * (1-p)
    })
    motes.forEach(({dot,y},i) => {
      dot.position.y = y + .24*Math.sin(t+i)
      dot.material.opacity = .6 + .4*Math.sin(t*1.7+i)
    })
    renderer.render(scene,camera)
    stage.classList.add('live')
    if (!motion.matches && !drag) request = requestAnimationFrame(render)
  }
  function refresh() {
    if (!request && visible && !lost && !document.hidden) request = requestAnimationFrame(render)
  }
  function hit(e) {
    const rect = canvas.getBoundingClientRect()
    const point = new T.Vector2(2*(e.clientX-rect.left)/rect.width-1,1-2*(e.clientY-rect.top)/rect.height)
    ray.setFromCamera(point,camera)
    const first = ray.intersectObjects(world.children, false).find(item => !item.object.material.transparent)
    return first?.object.userData.section
  }
  function hint(id) {
    tip.hidden = !id
    canvas.classList.toggle('hot',!!id)
    if (id) tip.textContent = document.querySelector('#'+id+' h2, #'+id+' h3').textContent + ' ↘'
  }
  function reset() {
    yaw = pitch = 0
    refresh()
  }
  stage.querySelector('.reset').onclick = reset
  canvas.addEventListener('keydown', e => {
    if (e.key === 'Home') reset()
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') yaw += e.key === 'ArrowLeft' ? -.24 : .24
    else if (e.key === 'Enter') location.hash = 'base'
    else return
    e.preventDefault()
    refresh()
  })
  canvas.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0) return
    drag = { x:e.clientX,y:e.clientY,yaw,pitch,moved:false }
    canvas.setPointerCapture(e.pointerId)
    hint('')
  })
  canvas.addEventListener('pointermove', e => {
    if (!e.isPrimary) return
    if (!drag) {
      if (e.pointerType === 'mouse') hint(hit(e))
      return
    }
    const x = e.clientX-drag.x, y = e.clientY-drag.y
    if (Math.hypot(x,y) > 5) drag.moved = true
    if (!drag.moved) return
    yaw = drag.yaw + x*.011
    pitch = Math.max(-.25, Math.min(.41,drag.pitch+y*.004))
    refresh()
  })
  canvas.addEventListener('pointerleave', () => hint(''))
  canvas.addEventListener('pointerup', e => {
    if (!e.isPrimary || !drag) return
    const id = !drag.moved && hit(e)
    if (id) location.hash = id
    drag = null
    refresh()
  })
  canvas.addEventListener('lostpointercapture', () => { drag = null; refresh() })
  canvas.addEventListener('webglcontextlost', e => {
    e.preventDefault()
    lost = true
    drag = null
    hint('')
    stage.classList.remove('live')
  })
  canvas.addEventListener('webglcontextrestored', () => { lost = false; updateSize() })
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    refresh()
  }).observe(stage)
  new ResizeObserver(updateSize).observe(stage)
  motion.addEventListener('change', refresh)
  document.addEventListener('visibilitychange', refresh)
  updateSize()
})()
