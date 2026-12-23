import {test} from 'node:test'
import assert from 'node:assert/strict'
import {bank} from './src/bank.js'
test('600 unique questions with stable IDs, 4 different answers and a source',()=>{
 assert.equal(bank.length,600)
 for(const key of ['q','id'])assert.equal(new Set(bank.map(x=>x[key])).size,bank.length)
 for(const x of bank){
  assert.equal(x.opts.length,4)
  assert.equal(new Set(x.opts).size,4)
  assert.ok(x.opts.every(Boolean)&&x.why)
  assert.equal(new URL(x.source).protocol,'https:')
 }
})
test('each topic has 150 questions',()=>{
 const topics=new Set(bank.map(x=>x.topic))
 assert.equal(topics.size,4)
 for(const t of topics)assert.equal(bank.filter(x=>x.topic===t).length,150)
})
test('stable deep links and coherent new question groups',()=>{
 for(const topic of ['space','science','animals','history']){
  const ids=bank.filter(q=>q.topic.toLowerCase()===topic).map(q=>q.id)
  assert.deepEqual(ids,Array.from({length:150},(_,i)=>topic+'-'+(i+1)))
 }
 const groups=new Map()
 for(const x of bank.slice(300)){
  assert.ok(x.why.length>20&&x.q.endsWith('?'),x.id)
  assert.ok(!x.q.toLowerCase().includes(x.opts[0].toLowerCase()),x.q)
  groups.set(x.group,(groups.get(x.group)||0)+1)
 }
 assert.equal(groups.size,60)
 for(const size of groups.values())assert.equal(size,5)
})
