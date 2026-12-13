// The dot beside each skill in Tech Stack: the technology's own brand colour where it has one.
// Black-and-white marks use the text colour, so they stay visible in dark mode.
const colors: Record<string, string> = {
  flutter: '#02569B',
  dart: '#0175C2',
  kotlin: '#7F52FF',
  java: '#ED8B00',
  swift: '#F05138',
  python: '#3776AB',
  javascript: '#F7DF1E',
  typescript: '#3178C6',
  sql: '#336791',
  'jetpack compose': '#4285F4',
  android: '#3DDC84',
  'native android/ios': '#3DDC84',
  ble: '#0082FC',
  'platform channels': '#02569B',
  'ros sdk': '#22314E',
  bloc: '#00B4AB',
  riverpod: '#00A4D3',
  provider: '#02569B',
  mvvm: '#8B5CF6',
  ddd: '#EC4899',
  'clean architecture': '#14B8A6',
  'clean and hexagonal architecture': '#14B8A6',
  'melos monorepo': '#F97316',
  'event-driven design': '#EAB308',
  'node.js': '#5FA04E',
  nestjs: '#E0234E',
  express: 'currentColor',
  'spring boot': '#6DB33F',
  rest: '#6366F1',
  websocket: '#4F46E5',
  'socket.io': 'currentColor',
  jwt: '#D63AFF',
  firebase: '#FFCA28',
  postgresql: '#4169E1',
  mysql: '#4479A1',
  mongodb: '#47A248',
  sqlite: '#0F80CC',
  'sql server': '#CC2927',
  redis: '#DC382D',
  hive: '#FFA000',
  objectbox: '#17A6A6',
  git: '#F05032',
  'github actions': '#2088FF',
  'ci/cd': '#22C55E',
  postman: '#FF6C37',
  n8n: '#EA4B71',
  razorpay: '#3395FF',
  revenuecat: '#F25A5A',
  'ai-assisted development': '#DA7756',
  'next.js': 'currentColor',
  angular: '#DD0031',
  payload: 'currentColor',
  'cloudflare workers': '#F38020',
  turborepo: '#EF4444',
  pnpm: '#F69220',
  'aws sqs': '#FF4F8B',
}

const fallback = [
  '#3B82F6',
  '#10B981',
  '#F59E0B',
  '#EF4444',
  '#8B5CF6',
  '#06B6D4',
  '#EC4899',
  '#84CC16',
]

export function techColor(name: string): string {
  const key = name.toLowerCase()
  const exact = colors[key] ?? colors[key.replace(/\s*\(.*\)$/, '')]
  if (exact) return exact
  let hash = 0
  for (const char of key) hash = (hash * 31 + char.charCodeAt(0)) >>> 0
  return fallback[hash % fallback.length] ?? '#3B82F6'
}
