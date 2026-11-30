import { describe, expect, it } from 'vitest'
import { privacyPolicy, termsOfUse } from '../data/legal'
import { dpGridFrames } from '../data/walkthroughs/dpGrid'
import { patterns } from '../data/walkthroughs/patterns'
import { problems } from '../data/walkthroughs/problems'
import { NAV_LINKS, WHATSAPP_MESSAGE, WHATSAPP_URL } from '../data/site'
import type { Frame } from '../types/walkthrough'

const kinds = (f: Frame) => [f.cells, f.list, f.grid, f.graph].filter(Boolean).length

describe('walkthrough data', () => {
  it('has all the problems and patterns from the design', () => {
    expect(problems).toHaveLength(12)
    expect(patterns).toHaveLength(10)
  })

  it.each([...problems, ...patterns].map((w) => [w.title, w] as const))('%s has well-formed frames', (_t, w) => {
    expect(w.frames.length).toBeGreaterThan(1)
    for (const frame of w.frames) {
      expect(frame.msg.length).toBeGreaterThan(0)
      expect(kinds(frame)).toBe(1) // exactly one visual per frame
    }
  })

  it('DP grid ends on the correct answer (56 paths in a 4 x 6 grid)', () => {
    const last = dpGridFrames[dpGridFrames.length - 1]
    expect(last.d[3][5]).toBe(56)
    expect(last.msg).toContain('56')
  })
})

describe('legal pages', () => {
  it.each([privacyPolicy, termsOfUse])('$title is complete', (doc) => {
    expect(doc.path).toMatch(/^\/[a-z]+$/)
    expect(doc.sections.length).toBeGreaterThan(3)
    for (const section of doc.sections) {
      expect(section.heading.length).toBeGreaterThan(0)
      expect(section.body.every((p) => p.trim().length > 0)).toBe(true)
    }
  })

  it('privacy and terms live at different paths', () => {
    expect(privacyPolicy.path).not.toBe(termsOfUse.path)
  })

  it('shows the real contact number, never a placeholder', () => {
    const text = [privacyPolicy, termsOfUse]
      .flatMap((d) => [d.intro, ...d.sections.flatMap((s) => [s.heading, ...s.body])])
      .join('\n')
    expect(text).toContain('+91 77519 37581')
    expect(text).not.toMatch(/placeholder|lorem|\[.*\]/i)
  })
})

describe('contact + navigation', () => {
  it('builds a WhatsApp link for the configured number with the pre-filled message', () => {
    const url = new URL(WHATSAPP_URL)
    expect(url.origin + url.pathname).toBe('https://wa.me/917751937581')
    expect(url.searchParams.get('text')).toBe(WHATSAPP_MESSAGE)
  })

  it('every nav link points at an element id that exists in a section', () => {
    const files = import.meta.glob<string>('../components/sections/*.tsx', {
      query: '?raw',
      import: 'default',
      eager: true,
    })
    const source = Object.values(files).join('\n')
    for (const link of [...NAV_LINKS, { href: '#top' }]) {
      expect(source).toContain(`id="${link.href.slice(1)}"`)
    }
  })
})
