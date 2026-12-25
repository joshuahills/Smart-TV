// Self-check for startAudio.js: node src/pages/Player/startAudio.check.mjs
import assert from 'node:assert/strict'
import { startAudioPick } from './startAudio.js'

const none = { index: null, optional: false }
// Jellyfin's placeholder for an unprobed channel names no track, even when it's handed back as a pick.
assert.deepEqual(startAudioPick(-1, { isLive: true, chosen: false }), none)
assert.deepEqual(startAudioPick(-1, { isLive: true, chosen: true }), none)
assert.deepEqual(startAudioPick(null, { isLive: true }), none)
assert.deepEqual(startAudioPick(undefined), none)
// A channel's automatic pick never reopens it, and a chosen one still can.
assert.deepEqual(startAudioPick(1, { isLive: true, chosen: false }), { index: 1, optional: true })
assert.deepEqual(startAudioPick(2, { isLive: true, chosen: true }), { index: 2, optional: false })
// Films and episodes are as they were, index 0 included.
assert.deepEqual(startAudioPick(0, { isLive: false, chosen: false }), { index: 0, optional: false })
assert.deepEqual(startAudioPick(2, { isLive: false, chosen: true }), { index: 2, optional: false })
