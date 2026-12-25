import $L from '../../../services/i18n.js'
import { formatClockTime } from '../../../utils/clock.js'
import { getImageUrl } from '../../../utils/helpers.js'
import { programAiringAt, programStart, progressAt } from '../../../utils/liveTvGuide.js'
import { headerModel } from './carouselModels.js'

// What ChannelBanner draws for a channel: its number, name and logo, and the program on now and the one after
// from `programs`, blank until the guide data is in.
export const bannerModel = (channel, programs, now, serverUrl, clock) => {
  const airing = programAiringAt(programs, now)
  const next = (programs || []).filter((p) => programStart(p) > now).sort((a, b) => programStart(a) - programStart(b))[0]
  const head = airing ? headerModel(channel, airing, clock) : { title: '', meta: '' }
  const logo = channel.ImageTags && channel.ImageTags.Primary
  return {
    id: channel.Id,
    channel: [channel.ChannelNumber, channel.Name].filter(Boolean).join('  '),
    logo: logo ? getImageUrl(serverUrl, channel.Id, 'Primary', { maxHeight: 220, tag: logo }) || '' : '',
    title: head.title,
    meta: head.meta,
    progress: airing ? progressAt(airing, now) : null,
    next: next ? `${$L('Next')}: ${formatClockTime(new Date(next.StartDate), clock)}  ${next.Name || ''}` : '',
  }
}
