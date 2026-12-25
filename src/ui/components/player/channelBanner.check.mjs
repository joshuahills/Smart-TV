// Self-check for channelBanner.js: node src/ui/components/player/channelBanner.check.mjs
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'

registerHooks({
  resolve(spec, ctx, next) {
    if (spec.startsWith('.') && !/\.(m?js|json)$/.test(spec)) spec += '.js'
    return next(spec, ctx)
  },
  load(url, ctx, next) {
    return next(url, url.endsWith('.json') ? { ...ctx, importAttributes: { type: 'json' } } : ctx)
  },
})
const { bannerModel } = await import('./channelBanner.js')

const now = Date.parse('2026-01-01T20:15:00Z')
const at = (h, m) => new Date(Date.UTC(2026, 0, 1, h, m)).toISOString()
const channel = { Id: 'c1', Name: 'BBC One HD', ChannelNumber: '101' }
const programs = [
  { Name: 'Later', StartDate: at(21, 30), EndDate: at(22, 0) },
  { Name: 'After', StartDate: at(21, 0), EndDate: at(21, 30) },
  { Name: 'News', StartDate: at(20, 0), EndDate: at(21, 0) },
]
const b = bannerModel(channel, programs, now, 'http://s', '24-hour')
assert.equal(b.channel, '101  BBC One HD')
assert.equal(b.title, 'News')
assert.equal(b.progress, 0.25)
assert.match(b.next, /After$/, 'the soonest one still to come')
assert.equal(b.logo, '', 'no logo without an image')
// Without guide data it's the channel alone, whose name isn't repeated as a title.
const bare = bannerModel(channel, [], now, 'http://s', '24-hour')
assert.deepEqual([bare.channel, bare.title, bare.meta, bare.progress, bare.next], ['101  BBC One HD', '', '', null, ''])
assert.match(bannerModel({ ...channel, ImageTags: { Primary: 't' } }, [], now, 'http://s').logo, /c1/)
console.log('channelBanner ok')
