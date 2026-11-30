import type { CSSProperties } from 'react'
import type { Cell, CellTone, Frame } from '../../types/walkthrough'
import './FrameView.css'

interface FrameViewProps {
  frame: Frame
  /** Larger cells, used in the "See the intuition" section. */
  large?: boolean
}

function cellSize(frame: Frame, large: boolean): number {
  const count = frame.cells ? frame.cells.length : 0
  if (large) return count > 8 ? 48 : 56
  return count > 8 ? 40 : 46
}

function CellWithTag({ cell, tone, className = '' }: { cell: { v: string | number; tag: string }; tone: CellTone; className?: string }) {
  return (
    <div className="frame__item">
      <div className={`cell cell--${tone} ${className}`}>{cell.v}</div>
      <div className="frame__tag">{cell.tag}</div>
    </div>
  )
}

/** Renders one frame (array, linked list, grid or graph, plus its extras) of a walkthrough. */
export function FrameView({ frame, large = false }: FrameViewProps) {
  const size = cellSize(frame, large)
  const style = { '--cell': `${size}px` } as CSSProperties

  return (
    <div className={`frame ${large ? 'frame--large' : ''}`} style={style}>
      {frame.cells && (
        <div className="frame__row">
          {frame.cells.map((c: Cell, i) => (
            <CellWithTag key={i} cell={c} tone={c.t} className={c.t === 'gap' ? 'cell--narrow' : ''} />
          ))}
        </div>
      )}

      {frame.list && <LinkedList list={frame.list} />}

      {frame.grid && (
        <div
          className="frame__grid"
          style={{ gridTemplateColumns: `repeat(${frame.grid.C}, ${size}px)`, '--cols': frame.grid.C } as CSSProperties}
        >
          {frame.grid.cells.flat().map((c, i) => (
            <div key={i} className={`cell cell--${c.t}`}>
              {c.v}
            </div>
          ))}
        </div>
      )}

      {frame.graph && <Graph graph={frame.graph} />}

      {frame.aux && (
        <div className="frame__aux">
          <span className="frame__aux-label">{frame.aux.label}</span>
          {frame.aux.items.map((item, i) => (
            <span key={i} className="frame__chip">
              {item}
            </span>
          ))}
          {!frame.aux.items.length && <span className="frame__aux-empty">(empty)</span>}
        </div>
      )}

      <div className="frame__vars">
        {(frame.vars ?? []).map(([name, value]) => (
          <span key={name}>
            {name} = <strong>{value}</strong>
          </span>
        ))}
      </div>
    </div>
  )
}

function LinkedList({ list }: { list: NonNullable<Frame['list']> }) {
  const tag = (i: number) =>
    [list.prev === i ? 'prev' : '', list.curr === i ? 'curr' : '', list.nxt === i ? 'next' : ''].filter(Boolean).join(' · ')

  const items: { kind: 'node' | 'null' | 'arrow'; v: string | number; tag: string; tone?: CellTone; hot?: boolean }[] = []
  items.push({ kind: 'null', v: 'null', tag: list.prev === -1 ? 'prev' : '' })
  for (let i = 0; i < 4; i++) {
    const dir = i === 0 ? (list.nx[0] === -1 ? '←' : '') : list.nx[i - 1] === i ? '→' : list.nx[i] === i - 1 ? '←' : ''
    items.push({ kind: 'arrow', v: dir, tag: '', hot: list.changed === i && dir !== '' })
    items.push({ kind: 'node', v: list.vals[i], tag: tag(i), tone: list.curr === i ? 'hot' : 'done' })
  }
  items.push({ kind: 'arrow', v: list.nx[3] === -1 ? '→' : '', tag: '' })
  items.push({ kind: 'null', v: 'null', tag: [list.curr === -1 ? 'curr' : '', list.nxt === -1 ? 'next' : ''].filter(Boolean).join(' · ') })

  return (
    <div className="frame__list">
      {items.map((it, i) =>
        it.kind === 'arrow' ? (
          <div key={i} className="frame__item">
            <div className={`frame__arrow ${it.hot ? 'frame__arrow--hot' : ''}`}>{it.v}</div>
            <div className="frame__tag" />
          </div>
        ) : (
          <CellWithTag key={i} cell={it} tone={it.kind === 'null' ? 'empty' : (it.tone as CellTone)} className={it.kind === 'null' ? 'cell--null' : ''} />
        ),
      )}
    </div>
  )
}

function Graph({ graph }: { graph: NonNullable<Frame['graph']> }) {
  const used = graph.used.map((p) => p.slice().sort().join(''))
  return (
    <div className="graph" aria-hidden="true">
      <svg width="360" height="180" viewBox="0 0 360 180">
        {graph.E.map(([u, v]) => (
          <line
            key={u + v}
            x1={graph.P[u][0]}
            y1={graph.P[u][1]}
            x2={graph.P[v][0]}
            y2={graph.P[v][1]}
            className={used.includes([u, v].sort().join('')) ? 'graph__edge graph__edge--used' : 'graph__edge'}
          />
        ))}
      </svg>
      {Object.keys(graph.P).map((id) => {
        const isCurrent = graph.cur === id
        const isDone = graph.done.has(id)
        const isSeen = graph.seen.has(id)
        const tone: CellTone = isCurrent ? 'hot' : isDone ? 'done' : isSeen ? 'cmp' : 'empty'
        const fill = isCurrent ? 'node--current' : isSeen && !isDone ? 'node--seen' : ''
        return (
          <div
            key={id}
            className={`cell cell--${tone} graph__node ${fill}`}
            style={{ left: graph.P[id][0] - 21, top: graph.P[id][1] - 21 }}
          >
            {id}
          </div>
        )
      })}
    </div>
  )
}
