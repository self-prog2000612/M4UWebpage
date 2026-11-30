import { TOPIC_PREVIEWS } from '../../data/content'
import { DP_COLS, dpGridFrames } from '../../data/walkthroughs/dpGrid'
import { useStepPlayer } from '../../hooks/useStepPlayer'
import { ControlButton } from '../common/ControlButton'
import { PauseIcon, PlayIcon, ResetIcon, StepBackIcon, StepForwardIcon } from '../common/icons'
import './DpTable.css'

type DpTone = 'hot' | 'cmp' | 'done' | 'empty'

export function DpTable() {
  const player = useStepPlayer(dpGridFrames.length)
  const frame = dpGridFrames[player.step]

  const cells = frame.d.flatMap((row, i) =>
    row.map((value, j) => {
      const isCurrent = frame.ci === i && frame.cj === j
      const isSource =
        frame.ci > 0 && frame.cj > 0 && ((i === frame.ci - 1 && j === frame.cj) || (i === frame.ci && j === frame.cj - 1))
      const isBase = (frame.ci === 0 && frame.cj === -1 && i === 0) || (frame.ci === -1 && frame.cj === 0 && j === 0)
      const isAnswer = frame.ci === -2 && i === 3 && j === 5
      const tone: DpTone = isCurrent || isBase || isAnswer ? 'hot' : isSource ? 'cmp' : value !== null ? 'done' : 'empty'
      return { tone, label: value === null ? (i === 0 && j === 0 ? 'S' : '') : value }
    }),
  )

  return (
    <section className="dp container" aria-labelledby="dp-title">
      <div className="dp__head">
        <div>
          <div className="eyebrow">TABULATION · DYNAMIC PROGRAMMING</div>
          <h2 id="dp-title" className="section-title">
            How a hard problem becomes a table
          </h2>
        </div>
        <div className="dp__meta">Unique paths · 4 × 6 grid · O(m·n)</div>
      </div>

      <div className="dp__card">
        <div className="dp__board">
          <div className="dp__grid" style={{ gridTemplateColumns: `repeat(${DP_COLS}, minmax(0, 1fr))` }}>
            {cells.map((c, i) => (
              <div key={i} className={`dp__cell dp__cell--${c.tone}`}>
                {c.label}
              </div>
            ))}
          </div>

          <div className="dp__controls">
            <ControlButton aria-label="Reset" onClick={() => player.goTo(0)}>
              <ResetIcon />
            </ControlButton>
            <ControlButton aria-label="Step back" onClick={() => player.goTo(player.step - 1)}>
              <StepBackIcon />
            </ControlButton>
            <ControlButton primary aria-label={player.playing ? 'Pause' : 'Play'} onClick={player.togglePlay}>
              {player.playing ? <PauseIcon /> : <PlayIcon />}
            </ControlButton>
            <ControlButton aria-label="Step forward" onClick={() => player.goTo(player.step + 1)}>
              <StepForwardIcon />
            </ControlButton>
            <input
              className="dp__scrub"
              type="range"
              min={0}
              max={player.last}
              value={player.step}
              onChange={(e) => player.goTo(Number(e.target.value))}
              aria-label="Table step"
            />
            <span className="dp__count">
              {player.step + 1} / {dpGridFrames.length}
            </span>
          </div>
        </div>

        <div className="dp__side">
          <div className="dp__label">THE QUESTION</div>
          <p className="dp__question">
            A robot starts top-left and can only move right or down. How many paths reach the bottom-right?
          </p>
          <div className="dp__label dp__label--ruled">THIS STEP</div>
          <p className="dp__msg" aria-live="polite">
            {frame.msg}
          </p>
          <div className="dp__formula">dp[i][j] = dp[i-1][j] + dp[i][j-1]</div>
        </div>
      </div>

      <div className="dp__previews">
        {TOPIC_PREVIEWS.map((p) => (
          <div key={p.title} className="dp__preview">
            <div className="dp__bars" aria-hidden="true">
              {p.bars.map((bar, i) => (
                <div
                  key={i}
                  className={`dp__bar ${'on' in bar && bar.on ? 'dp__bar--on' : ''}`}
                  style={{ height: bar.h }}
                />
              ))}
            </div>
            <div>
              <div className="dp__preview-title">{p.title}</div>
              <div className="dp__preview-copy">{p.copy}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
