import test from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'

// Exercise both production routes without contacting the provider or a real account.
const mocks = {
  'server-only': 'export {}',
  'auth-session': 'export const currentAccount=async()=>globalThis.session.account',
  'admin.server': 'export const isOwner=async()=>globalThis.session.owner',
  'billing.server': 'export const membership=async()=>({active:globalThis.session.active})',
  'data.server': 'export const privateDb=()=>globalThis.db',
}
registerHooks({
  resolve(s, c, next) {
    const key = s.split('/').at(-1)
    if (Object.hasOwn(mocks, key)) return { url:'data:text/javascript,'+encodeURIComponent(mocks[key]), shortCircuit:true }
    return next(s.startsWith('.') && c.parentURL?.endsWith('.ts') && !s.endsWith('.ts') ? s+'.ts' : s, c)
  },
})
const { POST: transcribe } = await import('../app/api/study/handwriting/route.ts')
const { POST: correct } = await import('../app/api/study/feedback/route.ts')
const { inkWidth, inkHeight } = await import('../lib/handwriting.ts')
const url = 'https://www.trilhadaprova.com.br/api/study/'
const essay = (extra={}, headers={}) => correct(new Request(url+'feedback', {
  method:'POST', headers:{ 'content-type':'application/json', ...headers },
  body:JSON.stringify({kind:'essay', track:'enem', theme:'Acesso à leitura', answer:'Um livro na escola.', ...extra}),
}))
const read = body => transcribe(new Request(url+'handwriting', {method:'POST', headers:{'content-type':'image/png'}, body}))

test('Corujinha controla acesso, cota e uso do Claude sem registrar texto nem imagem', async t => {
  process.env.NODE_ENV='production'
  delete process.env.ANTHROPIC_API_KEY
  delete process.env.STUDY_AI_CLAUDE_PRODUCTION
  delete process.env.ANTHROPIC_BRL_PER_MILLION
  globalThis.session = {account:null, owner:false, active:true, quota:true}
  const metrics = []
  let reservations = 0
  globalThis.db = {
    rpc(name, args) {
      assert.equal(name,'reserve_study_essay')
      assert.equal(args.account,'student')
      reservations++
      return {abortSignal(){return this},throwOnError:async()=>({data:session.quota})}
    },
    from(name) {
      assert.equal(name,'study_ai_usage')
      return {insert(row){metrics.push(row);return this},abortSignal(){return this},throwOnError:async()=>{}}
    },
  }
  let result='Um livro [ilegível].', stop='end_turn', busy=false
  const calls=[]
  t.mock.method(globalThis, 'fetch', async (endpoint, init)=>{
    assert.equal(endpoint,'https://api.anthropic.com/v1/messages')
    assert.equal(init.headers['x-api-key'],'test-key')
    assert.equal(init.redirect,'error')
    calls.push(JSON.parse(init.body))
    if (busy) return new Response(null,{status:429})
    return Response.json({stop_reason:stop, content:[{type:'thinking',thinking:'internal'},{type:'text',text:result}],
      usage:{input_tokens:4800,output_tokens:1600}})
  })
  assert.equal((await essay()).status,503)
  process.env.ANTHROPIC_API_KEY='test-key'
  assert.equal((await essay()).status,401)
  session.account='student'
  assert.equal((await essay()).status,403)
  process.env.STUDY_AI_CLAUDE_PRODUCTION='true'
  session.active=false
  assert.equal((await essay()).status,403)
  session.active=true
  assert.equal((await essay({},{'sec-fetch-site':'cross-site'})).status,403)
  assert.equal((await read('invalid image')).status,400)
  assert.equal(reservations,0)
  session.quota=false
  assert.equal((await essay()).status,429)
  assert.equal(calls.length,0)
  session.quota=true
  // A PNG envelope is enough for the route validation. The mock never decodes it.
  const sheet=Buffer.alloc(84)
  sheet.write('89504e470d0a1a0a0000000d49484452',0,'hex')
  sheet.writeUInt32BE(inkWidth,16)
  sheet.writeUInt32BE(inkHeight,20)
  sheet.write('IEND',sheet.length-8)
  const response=await read(sheet)
  assert.equal(response.status,200)
  assert.deepEqual(await response.json(),{text:result})
  assert.match(response.headers.get('cache-control'),/no-store/)
  assert.equal(calls[0].model,'claude-haiku-5-5')
  assert.equal(calls[0].messages[0].content[0].source.data,sheet.toString('base64'))
  assert.match(calls[0].system,/transcrição literal/)
  result='Reforce a tese.'
  assert.deepEqual(await (await essay()).json(),{feedback:result})
  assert.match(calls[1].system,/cinco competências/)
  assert.equal(JSON.parse(calls[1].messages[0].content).textoDoAluno,'Um livro na escola.')
  assert.deepEqual(metrics[1],{agent:'essay',provider:'Anthropic',model:'claude-haiku-5-5',input_tokens:4800,output_tokens:1600,brl:0.00704})
  assert.equal(metrics[0].agent,'handwriting')
  assert.equal((await essay({track:'concursos',contestId:'seduc-sp-01-2026'})).status,200)
  assert.match(calls[2].system,/técnico-didática/)
  stop='max_tokens'
  assert.equal((await read(sheet)).status,422)
  assert.equal((await essay()).status,422)
  busy=true
  assert.equal((await essay()).status,503)
  assert.equal(calls.length,6)
  assert.equal(reservations,7)
})
