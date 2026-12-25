// Channel changes one at a time, the latest pick winning. A tune that's still asking the server for its stream
// can't be stopped cleanly, since the tuner it opens would be left running, so the next one waits for it and the
// channels passed over meanwhile are never opened. A tune that hangs is only waited on for so long.
const WAIT_MS = 8000

export const createTuneQueue = (run, setTimer = setTimeout) => {
  let turn = 0
  let running = null
  return async (channel) => {
    const mine = ++turn
    if (running) {
      await Promise.race([running, new Promise((resolve) => setTimer(resolve, WAIT_MS))])
      if (mine !== turn) return
    }
    const job = Promise.resolve(run(channel)).catch(() => {})
    running = job
    await job
    if (running === job) running = null
  }
}
