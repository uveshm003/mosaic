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
      label: 'SpeakUp: picking a topic, drawing a card and practising against the timer',
    },
    shots: [
      { src: '/work/speakup/card.webp', alt: 'A topic card, with its guide and vocabulary' },
      { src: '/work/speakup/guide.webp', alt: 'The short guide for a topic' },
      {
        src: '/work/speakup/timer.webp',
        alt: 'Practising against the timer, with the guide below',
      },
    ],
  },
  quickserve: {
    size: PHONE,
    video: {
      src: '/work/quickserve/demo.mp4',
      poster: '/work/quickserve/home.webp',
      label: 'QuickServe: booking a home cleaning, from the service list to the confirmation',
    },
    shots: [
      { src: '/work/quickserve/package.webp', alt: 'Choosing a package for a home cleaning' },
      { src: '/work/quickserve/cart.webp', alt: 'The cart, with taxes and the total' },
      { src: '/work/quickserve/confirmed.webp', alt: 'The booking is confirmed' },
    ],
    note: 'Recorded with sample data.',
  },
  mosaic: {
    size: [1000, 625],
    video: {
      src: '/work/mosaic/demo.mp4',
      poster: '/work/mosaic/flutter.webp',
      label: 'Mosaic: the Flutter and Product sites it publishes, in light and dark',
    },
    shots: [{ src: '/work/mosaic/product.webp', alt: 'The Product site in dark mode' }],
  },
}
