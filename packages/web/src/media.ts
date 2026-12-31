/** Videos and screenshots of the personal projects. The files are in packages/web/media, which
    the Flutter and Product apps copy to public/work when they build. */

export interface ProjectMedia {
  /** Width / height of the video and the screenshots. */
  size: [number, number]
  video: { src: string; poster: string; label: string }
  shots: { src: string; alt: string }[]
  note?: string
}

const PHONE: [number, number] = [480, 1067]

export const projectMedia: Partial<Record<string, ProjectMedia>> = {
  speakup: {
    size: PHONE,
    video: {
      src: '/work/speakup/demo.mp4',
      poster: '/work/speakup/home.webp',
      label:
        'SpeakUp: reading the notes on a topic, speaking for 30 seconds and seeing it in Progress',
    },
    shots: [
      { src: '/work/speakup/notes.webp', alt: 'The talking points for a topic' },
      {
        src: '/work/speakup/timer.webp',
        alt: 'Speaking from the talking points, with the voice and the time left below',
      },
      { src: '/work/speakup/progress.webp', alt: 'Past sessions, with the time spoken in each' },
    ],
    note: 'Recorded with sample data and a simulated voice.',
  },
  quickserve: {
    size: PHONE,
    video: {
      src: '/work/quickserve/demo.mp4',
      poster: '/work/quickserve/home.webp',
      label: 'QuickServe: booking a home cleaning, from the service list to the booking',
    },
    shots: [
      { src: '/work/quickserve/package.webp', alt: 'Choosing a package for a home cleaning' },
      { src: '/work/quickserve/time.webp', alt: 'Choosing the day and hour of the visit' },
      { src: '/work/quickserve/confirmed.webp', alt: 'The booking is confirmed' },
    ],
    note: 'Recorded with sample data.',
  },
  mosaic: {
    size: [1000, 625],
    video: {
      src: '/work/mosaic/demo.mp4',
      poster: '/work/mosaic/flutter.webp',
      label: 'Mosaic: the products and projects on the Flutter site, then the Product site',
    },
    shots: [{ src: '/work/mosaic/product.webp', alt: 'The Product site in dark mode' }],
  },
}
