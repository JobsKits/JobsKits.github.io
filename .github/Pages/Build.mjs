// Read only the index, so local previews and untracked files can never enter the Pages artifact.
import { execFileSync } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { Script, runInNewContext } from 'node:vm'
import assert from 'node:assert/strict'

const cwd = fileURLToPath(new URL('../../',import.meta.url))
const git = (args,input) => execFileSync('git',args,{cwd,input,maxBuffer:8*1024*1024})
const root = '官网/'
const assets = ['index.html','Style.css','Catalog.js','Home.js','Scene.js','Languages.js',
  'Vendor/three.js','Vendor/LICENSE','Vendor/GitHub.svg','Logo.svg','Island.png']
const files = new Map()
for (const row of git(['ls-files','--stage','-z','--',root]).toString().split('\0').filter(Boolean)) {
  const [entry,path] = row.split('\t')
  const [mode,hash,stage] = entry.split(' ')
  assert.equal(stage,'0',path)
  files.set(path,{mode,hash})
}
assert(files.size,'Missing website')
const marked = []
const attrs = git(['check-attr','--cached','-z','--stdin','jobs-pages'],[...files.keys()].join('\0')+'\0').toString().split('\0')
for (let i=0;i<attrs.length-1;i+=3) if(attrs[i+2]==='set') marked.push(attrs[i])
assert.deepEqual(marked.sort(),assets.map(path => root+path).sort(),'Public asset manifest mismatch')

const blobs = new Map()
for (const path of assets) {
  const {mode,hash} = files.get(root+path)
  assert.equal(mode,'100644',path)
  const data = git(['cat-file','blob',hash])
  assert(data.length && !data.toString('utf8',0,80).includes('git-lfs.github.com/spec'),path)
  if(path.endsWith('.js')) new Script(data.toString(),{filename:path})
  blobs.set(path,data)
}
const html = blobs.get('index.html').toString()
assert(html.includes('src="./Scene.js"') && html.includes('src="./Vendor/three.js"'))
for (const [,url] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
  if (url.startsWith('#')) assert(html.includes('id="'+url.slice(1)+'"'),url)
  else if (url.startsWith('./')) assert(blobs.has(url.slice(2)),url)
  else assert(/^https:\/\/(?:github\.com\/JobsKits|jobskits\.github\.io\/JobsDocs)\b/.test(url),url)
}
for (const [link] of html.matchAll(/<a\b[^>]*href="https:[^>]+>/g)) {
  assert(link.includes('target="_blank"') && link.includes('rel="noopener'),link)
}
const read = (path,name) => JSON.parse(runInNewContext(blobs.get(path).toString()+'\n;JSON.stringify('+name+')', {}, {timeout:1000}))
const catalog = read('Catalog.js','catalog')
const languages = read('Languages.js','languages')
assert.equal(Object.keys(languages).length,10)
for (const words of Object.values(languages)) {
  assert.deepEqual(Object.keys(words).sort(),Object.keys(languages.zh).sort())
  for (const [,key] of html.matchAll(/data-(?:i|label)="([^"]+)"/g)) assert(words[key]?.trim(),key)
}
const groups = {featured:6,products:12,learning:3,base:13,tools:17,collection:2}
for (const [key,count] of Object.entries(groups)) assert.equal(catalog.filter(p=>p.group===key).length,count,key)
for (const key of ['repo','id']) assert.equal(new Set(catalog.map(p=>p[key])).size,catalog.length,key)
for (const project of catalog) {
  assert(Object.hasOwn(groups,project.group))
  assert(/^[a-z]+$/.test(project.id),project.id)
  assert(/^https:\/\/github\.com\/JobsKits\/[\w.-]+(?:\/tree\/(?:main|byPods)(?:\/[^?#]+)?)?$/.test(project.repo),project.repo)
  for (const lang of Object.keys(languages)) assert(project.description[lang]?.trim(),project.id+' / '+lang)
  if(project.site) assert(/^https:\/\/jobskits\.github\.io\/[\w.-]+\/$/.test(project.site) ||
    project.site==='https://jobs-device-info-pages.pages.dev/',project.site)
  delete project.local
}
assert(catalog.some(p=>p.id==='pods' && p.repo.endsWith('/tree/byPods')))
assert(catalog.some(p=>p.id==='objc' && p.repo.endsWith('/tree/main')))
assert.deepEqual(catalog.filter(p=>p.group==='featured').map(p=>p.id),['tree','shell','setup','python','extension','docs'])

// Pages can be configured before the first successful release. Keep source links usable in that interval.
async function published(url) {
  try {
    const response = await fetch(url,{method:'HEAD',redirect:'error',signal:AbortSignal.timeout(8000)})
    return response.status===200 && /text\/html/i.test(response.headers.get('content-type') || '')
  } catch {
    return false
  }
}
if (process.argv.includes('--probe')) {
  const pending = catalog.filter(p=>p.site)
  for (let i=0;i<pending.length;i+=5) {
    await Promise.all(pending.slice(i,i+5).map(async p=>{
      p.published = await published(p.site)
      console.log(p.id, p.published ? 'website' : 'repository only')
    }))
  }
}
blobs.set('Catalog.js','const catalog = '+JSON.stringify(catalog)+'\n')
assert(process.argv[2] && !process.argv[2].startsWith('--'),'Pass a new destination directory')
const dest = resolve(process.argv[2])
mkdirSync(dest)
for(const [path,data] of blobs) {
  const output = join(dest,path)
  mkdirSync(dirname(output),{recursive:true})
  writeFileSync(output,data,{flag:'wx'})
}
console.log('Exported',catalog.length,'entries and',blobs.size,'files')
