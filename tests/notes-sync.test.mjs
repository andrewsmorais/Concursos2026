// Teste de lógica do hook. Só memória, com agenda de efeitos e API simuladas.
import {registerHooks} from 'node:module'
import test from 'node:test'
import assert from 'node:assert/strict'
const mockedReact = 'data:text/javascript,'+encodeURIComponent('export const useState=(x)=>globalThis.stateHook(x),useRef=(x)=>globalThis.refHook(x),useEffect=(fn,deps)=>globalThis.effectHook(fn,deps)')
const mocks = {
 'auth-session': "export const currentAccount=async()=> 'student'",
 'data.server': 'export const privateDb=()=>globalThis.fakeDb',
 'billing.server': 'export const membership=()=>{throw Error("Unexpected call")}',
}
registerHooks({resolve(specifier,ctx,next){
  const mock=mocks[specifier.split('/').at(-1)]
  if(mock && ctx.parentURL?.endsWith('/study/notes/route.ts'))return {url:'data:text/javascript,'+encodeURIComponent(mock),shortCircuit:true}
  if(specifier==='react'&&ctx.parentURL?.endsWith('/use-study-notes.ts'))return {url:mockedReact,shortCircuit:true}
  return next(specifier,ctx)
}})
const {default:useNotes}=await import('../app/portal/use-study-notes.ts')
const {GET}=await import('../app/api/study/notes/route.ts')
const memory=new Map()
let cloud=new Map(),requests=[]
globalThis.localStorage={getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v)}
globalThis.window={setInterval:()=>0,addEventListener:()=>{},removeEventListener:()=>{}}
Object.defineProperty(globalThis,'navigator',{value:{onLine:true}})
globalThis.setTimeout=()=>0
let interrupted=false, rejected, downloaded=0
globalThis.fetch=async(url,init)=>{
 const {pathname,searchParams:q}=new URL(url,'https://example.org')
 assert.equal(pathname,'/api/study/notes')
 if(q.has('index')){
  if(interrupted && q.has('after'))return new Response('',{status:503})
  const index=[...cloud.values()].filter(r=>r.id>(q.get('after')||'')).sort((a,b)=>a.id.localeCompare(b.id))
   .slice(0,200).map(({id,revision})=>({id,revision}))
  return Response.json({index,next:index.length===200?index.at(-1).id:null})
 }
 if(q.has('ids')){
  const ids=q.get('ids').split(',')
  assert.ok(ids.length<=20)
  // Server may shorten a batch to stay within the response size limit.
  const pages=ids.slice(0,13).map(id=>cloud.get(id))
  downloaded+=pages.length
  return Response.json({pages})
 }
 const {id,revision,note}=JSON.parse(init.body)
 requests.push(id)
 if(id===rejected)return new Response('Payload too large',{status:413})
 const prev=cloud.get(id)
 if(revision!==(prev?.revision??0))return Response.json({remote:prev},{status:409})
 cloud.set(id,{id,data:note,revision:revision+1})
 return Response.json({revision:revision+1})
}
function device(label){
 let cells=[],index=0,effects=[],current
 function render(){
  index=0
  globalThis.stateHook=v=>{
   const n=index++
   if(!(n in cells))cells[n]=v
   return [cells[n],value=>cells[n]=value]
  }
  globalThis.refHook=v=>cells[index++]??={current:v}
  globalThis.effectHook=(fn,deps)=>{
    const n=index++
    if(!cells[n]||cells[n].some((dep,i)=>dep!==deps[i]))effects.push(fn)
    cells[n]=deps
  }
  current=useNotes(label,true,'estudante-ficticio',true)
  effects.splice(0).forEach(f=>f())
  return current
 }
 async function tick(){
  render()
  const run=cells.find(c=>typeof c?.current==='function')
  await run.current()
  return render()
 }
 return {async start(){render();render();await new Promise(r=>setImmediate(r));return render()},tick,update:list=>render().update(list)}
}
const note=(id,title,updated)=>({id,title,updated,blocks:[{id:'p',text:title,kind:'p'}]})
const key='00000000-0000-4000-8000-000000000001'
const other='00000000-0000-4000-8000-000000000002'

test('API real de leitura pagina por ID, respeita o dono e limita o tamanho dos lotes',async()=>{
 const rows=Array.from({length:1001},(_,i)=>{
  const id=key.slice(0,-4)+String(i+1).padStart(4,'0')
  return {owner_id:'student',id,revision:1,data:note(id,'Página '+i,i)}
 })
 rows.push({...rows[0],owner_id:'other',revision:2})
 globalThis.fakeDb={from(table){
  assert.equal(table,'note_pages')
  let result=rows
  return {
   select(keys){this.keys=keys.split(',');return this},
   eq(name,val){result=result.filter(row=>row[name]===val);return this},
   order(name){assert.equal(name,'id');return this},
   gt(name,val){result=result.filter(row=>row[name]>val);return this},
   in(name,values){result=result.filter(row=>values.includes(row[name]));return this},
   limit(count){this.size=count;return this},
   then(resolve){resolve({data:result.slice(0,this.size).map(row=>Object.fromEntries(this.keys.map(k=>[k,row[k]])))})},
  }
 }}
 const get=params=>GET(new Request('https://example.org/api/study/notes?'+params))
 let after=null
 const received=[]
 do {
  const result=await (await get('index=1'+(after?'&after='+after:''))).json()
  received.push(...result.index)
  after=result.next
 }while(after)
 assert.equal(received.length,1001)
 assert.equal(new Set(received.map(row=>row.id)).size,1001)
 assert.ok(received.every(row=>row.revision===1 && !row.data))
 assert.equal((await get('index=1&after=wrong')).status,400)
 assert.equal((await get('ids='+received.slice(0,21).map(row=>row.id))).status,400)
 const query='ids='+key+','+other
 assert.equal((await (await get(query)).json()).pages.length,2)
 for(const row of rows.slice(0,2))row.data.blocks[0].text='é'.repeat(1000000)
 assert.equal((await (await get(query)).json()).pages.length,1)
})

test('a página grande ou uma resposta HTTP 413 não impede outras páginas',async()=>{
 for (const preflight of [true,false]) {
  memory.clear();cloud.clear();requests=[]
  rejected=preflight?undefined:key
  const a=device('A')
  await a.start()
  const large=note(key,'Desenho',1)
  if(preflight)large.blocks[0].text='á'.repeat(1500000)
  a.update([large,note(other,'Outra',2)])
  const result=await a.tick()
  assert.match(result.status,/pendente.*Desenho.*limite/)
  assert.equal(requests.includes(key),!preflight)
  assert.deepEqual([...result.cloudIds],[other])
  assert.deepEqual((await device('B').start()).notes.map(n=>n.title),['Outra'])
  assert.equal((await device('A').start()).notes.find(n=>n.id===key).blocks[0].text,large.blocks[0].text)
  rejected=undefined
  a.update([note(key,'Menor',3)])
  assert.equal((await a.tick()).cloudIds.size,2)
 }
})

test('501 e 1.001 páginas incluindo a lixeira, interrupção e leitura incremental',async()=>{
 for(const count of [501,1001]){
  memory.clear();cloud.clear();downloaded=0
  for(let i=1;i<=count;i++){
   const id=key.slice(0,-4)+String(i).padStart(4,'0')
   cloud.set(id,{id,data:{...note(id,'Nota '+i,i),trashed:i===count?id:undefined},revision:1})
  }
  const a=device('A')
  interrupted=true
  assert.match((await a.start()).status,/pendente/)
  interrupted=false
  const result=await a.tick()
  assert.equal(result.cloudIds.size,count)
  assert.equal(result.notes.filter(n=>n.trashed).length,1)
  assert.match(result.status,/Sincronizado/)
  downloaded=0
  await a.tick()
  assert.equal(downloaded,0)
  cloud.set(key,{id:key,data:note(key,'Atualizada',1),revision:2})
  assert.equal((await a.tick()).notes.find(n=>n.id===key).title,'Atualizada')
  assert.equal(downloaded,1)
 }
})

test('duas edições no mesmo instante preservam textos distintos, sem duplicar conteúdo idêntico',async()=>{
 for(const fresh of [false,true]) for(const equal of [false,true]){
  memory.clear();cloud.clear()
  const a=device('A'),b=device('B')
  await a.start()
  if(!fresh){a.update([note(key,'Original',1)]);await a.tick()}
  await b.start()
  const edit=note(key,'Trabalho',2)
  edit.blocks[0].text='Local'
  b.update([edit])
  const remote=note(key,'Trabalho',equal?3:2)
  remote.blocks[0].text=equal?'Local':'Remoto'
  a.update([remote]);await a.tick()
  const result=await b.tick()
  assert.deepEqual(result.notes.map(n=>n.blocks[0].text).sort(),equal?['Local']:['Local','Remoto'])
  if(!equal)assert.ok(result.notes.some(n=>n.title.includes('recuperação')))
  assert.equal((await b.tick()).notes.length,equal?1:2)
 }
})
