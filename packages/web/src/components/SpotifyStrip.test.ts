import { describe, expect, it } from 'vitest'
import { parseTrack } from './SpotifyStrip'

describe('parseTrack', () => {
  const track = {
    playing: true,
    title: 'Song',
    artists: 'Someone',
    album: 'Album',
    image: 'https://i.scdn.co/image/abc',
    url: 'https://open.spotify.com/track/123',
  }

  it('keeps a well-formed track', () => {
    expect(parseTrack(track)).toEqual(track)
  })

  it('drops links that are not Spotify over https', () => {
    const parsed = parseTrack({
      ...track,
      url: 'javascript:alert(1)',
      image: 'http://i.scdn.co/image/abc',
    })
    expect(parsed?.url).toBe('https://open.spotify.com')
    expect(parsed?.image).toBeNull()
    expect(parseTrack({ ...track, url: 'https://open.spotify.com.evil.example/x' })?.url).toBe(
      'https://open.spotify.com',
    )
  })

  it('gives null without a title or for anything but an object', () => {
    expect(parseTrack({ ...track, title: '' })).toBeNull()
    expect(parseTrack(null)).toBeNull()
    expect(parseTrack('nope')).toBeNull()
  })
})
