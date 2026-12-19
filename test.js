import {test} from 'node:test'
import assert from 'node:assert/strict'
import {bank} from './src/bank.js'
test('300 unique questions with stable IDs, 4 different answers and a source',()=>{
 assert.equal(bank.length,300)
 for(const key of ['q','id'])assert.equal(new Set(bank.map(x=>x[key])).size,bank.length)
 for(const x of bank){
  assert.equal(x.opts.length,4)
  assert.equal(new Set(x.opts).size,4)
  assert.ok(x.opts.every(Boolean)&&x.why)
  assert.equal(new URL(x.source).protocol,'https:')
 }
})
test('each topic has 75 questions',()=>{
 const topics=new Set(bank.map(x=>x.topic))
 assert.equal(topics.size,4)
 for(const t of topics)assert.equal(bank.filter(x=>x.topic===t).length,75)
})
