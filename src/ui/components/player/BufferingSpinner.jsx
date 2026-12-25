import { onCleanup, onMount } from 'solid-js'
import { uiFont } from '../../text.js'
import { bufferingArc } from './bufferingArc.js'

const SIZE = 80
const TURN_MS = 1000

// The turning arc in the middle of the screen while a stream loads or buffers. `label` goes under it, for a
// reconnect's progress. Mount it only while it shows.
export default function BufferingSpinner(props) {
  let node
  let raf = null
  onMount(() => {
    const started = Date.now()
    const turn = () => {
      node.lng.rotation = (2 * Math.PI * ((Date.now() - started) % TURN_MS)) / TURN_MS
      raf = requestAnimationFrame(turn)
    }
    raf = requestAnimationFrame(turn)
  })
  onCleanup(() => cancelAnimationFrame(raf))
  return (
    <view width={1920} height={1080}>
      <view ref={node} x={(1920 - SIZE) / 2} y={(1080 - SIZE) / 2} width={SIZE} height={SIZE} src={bufferingArc(SIZE)} />
      <text y={604} maxWidth={1920} contain="width" textAlign="center" fontFamily={uiFont()} fontSize={24} lineHeight={33} color="#ffffffff" alpha={props.label ? 1 : 0}>
        {props.label || ' '}
      </text>
    </view>
  )
}
