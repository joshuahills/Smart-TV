// Self-check for tuneQueue.js: node src/pages/Player/tuneQueue.check.mjs
import assert from 'node:assert/strict'
import { createTuneQueue } from './tuneQueue.js'

const settle = () => new Promise((r) => setTimeout(r, 0))
const opened = []
const done = []
const timers = []
const tune = createTuneQueue((c) => (opened.push(c), new Promise((resolve, reject) => done.push({ resolve, reject }))), (fn) => timers.push(fn))

tune('a')
assert.deepEqual(opened, ['a'], 'the first press tunes at once')
tune('b')
tune('c')
tune('d')
await settle()
assert.deepEqual(opened, ['a'], 'the rest wait for the stream being opened')
done[0].resolve()
await settle()
assert.deepEqual(opened, ['a', 'd'], 'and only the last one opens')
tune('e')
done[1].reject(new Error('no tuner'))
await settle()
assert.deepEqual(opened, ['a', 'd', 'e'], 'a tune that failed lets the next one go')
timers.length = 0
tune('f')
timers.forEach((fn) => fn())
await settle()
assert.deepEqual(opened, ['a', 'd', 'e', 'f'], 'a tune that hangs is not waited on forever')
console.log('tuneQueue ok')
