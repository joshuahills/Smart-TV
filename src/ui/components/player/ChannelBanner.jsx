import { Show, createEffect, createSignal, on } from 'solid-js'
import { fontFor, uiFont } from '../../text.js'
import { theme } from '../../theme.js'

const X = 96
const LOGO_W = 180
const LOGO_H = 110
const BAR_W = 640

// What channel up and down are tuning to: the channel, what's on it and what's next, along the bottom of the
// screen. `b` is a model from channelBanner.js.
export default function ChannelBanner(props) {
  const [size, setSize] = createSignal(null)
  createEffect(on(() => props.b.logo, () => setSize(null), { defer: true }))
  const onLogo = (dim) => {
    if (!dim || !dim.w || !dim.h) return
    const scale = Math.min(LOGO_W / dim.w, LOGO_H / dim.h)
    setSize({ w: dim.w * scale, h: dim.h * scale })
  }
  const textX = () => (props.b.logo ? X + LOGO_W + 32 : X)
  const line = (text, size, y, color, weight) => (
    <text x={textX()} y={y} fontFamily={text() ? fontFor(text(), weight) : uiFont()} fontSize={size} lineHeight={size * 1.25} maxWidth={1920 - X - textX()} maxLines={1} color={color}>
      {text() || ' '}
    </text>
  )
  return (
    <view y={700} width={1920} height={380}>
      <view width={1920} height={380} colorTop="#00000000" colorBottom="#000000e6" />
      <view>
        <Show when={props.b.logo}>
          <view
            alpha={size() ? 1 : 0}
            x={X + (LOGO_W - (size() ? size().w : LOGO_W)) / 2}
            y={130 + (LOGO_H - (size() ? size().h : LOGO_H)) / 2}
            width={size() ? size().w : LOGO_W}
            height={size() ? size().h : LOGO_H}
            src={props.b.logo}
            onEvent={{ loaded: (_, e) => onLogo(e && e.dimensions) }}
          />
        </Show>
      </view>
      {line(() => props.b.channel, 28, 104, '#ffffffcc', 'bold')}
      {line(() => props.b.title, 42, 144, '#ffffffff', 'bold')}
      {line(() => props.b.meta, 24, 206, '#ffffffcc')}
      <view x={textX()} y={250} width={BAR_W} height={5} borderRadius={2.5} color="#ffffff40" alpha={props.b.progress == null ? 0 : 1} />
      <view x={textX()} y={250} width={Math.max(5, BAR_W * (props.b.progress || 0))} height={5} borderRadius={2.5} color={theme().accent} alpha={props.b.progress == null ? 0 : 1} />
      {line(() => props.b.next, 24, 272, '#ffffff99')}
    </view>
  )
}
