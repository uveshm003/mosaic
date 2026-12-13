import { describe, expect, it } from 'vitest'
import { parseContributionsHtml } from './github'

// The shape of github.com/users/<login>/contributions, trimmed to what the parser reads.
const html = `
<h2 id="js-contribution-activity-description">1,234 contributions in the last year</h2>
<table><tbody>
<tr>
  <td data-date="2026-12-06" data-level="0" id="day-a" class="ContributionCalendar-day"></td>
  <td data-date="2026-12-07" data-level="2" id="day-b" class="ContributionCalendar-day"></td>
</tr>
<tr>
  <td data-date="2026-12-08" data-level="4" id="day-c" class="ContributionCalendar-day"></td>
</tr>
</tbody></table>
<tool-tip for="day-a" popover="manual">No contributions on December 6th.</tool-tip>
<tool-tip for="day-b" popover="manual">3 contributions on December 7th.</tool-tip>
<tool-tip for="day-c" popover="manual">1,024 contributions on December 8th.</tool-tip>
`

describe('parseContributionsHtml', () => {
  it('reads days, levels, counts and the yearly total', () => {
    const cal = parseContributionsHtml(html)
    expect(cal).not.toBeNull()
    expect(cal?.total).toBe(1234)
    expect(cal?.from).toBe('2026-12-06')
    expect(cal?.to).toBe('2026-12-08')
    // 2026-12-06 is a Sunday, so one week holds all three days.
    expect(cal?.weeks).toHaveLength(1)
    const week = cal?.weeks[0] ?? []
    expect(week[0]).toEqual({ date: '2026-12-06', level: 0, count: 0 })
    expect(week[1]).toEqual({ date: '2026-12-07', level: 2, count: 3 })
    expect(week[2]).toEqual({ date: '2026-12-08', level: 4, count: 1024 })
    expect(week[3]).toBeNull()
  })

  it('starts a new week on Sunday', () => {
    const cal = parseContributionsHtml(
      '<td data-date="2026-12-12" data-level="1" id="x"></td><td data-date="2026-12-13" data-level="1" id="y"></td>',
    )
    expect(cal?.weeks).toHaveLength(2)
    expect(cal?.weeks[0]?.[6]?.date).toBe('2026-12-12')
    expect(cal?.weeks[1]?.[0]?.date).toBe('2026-12-13')
  })

  it('gives null for a page without a calendar', () => {
    expect(parseContributionsHtml('<html><body>Not found</body></html>')).toBeNull()
  })
})
