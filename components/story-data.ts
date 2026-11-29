export type Door = { id: string; name: string; series: string; blurb: string; image: string; w: number; h: number; style: string; finish: string; material: string; tabs: string[] }

// Edit this list to change the doors shown in the carousel and in "Our Collections".
export const DOORS: Door[] = [
  { id: 'linear', name: 'Linear Wooden Door', series: 'Signature Series', blurb: 'Premium designs for modern spaces.', image: '/doors/digital.jpg', w: 370, h: 760, style: 'Modern', finish: 'Natural', material: 'Wood', tabs: ['Wooden', 'Modern'] },
  { id: 'carved', name: 'Carved Wooden Door', series: 'Classic Series', blurb: 'Timeless carving with a warm, natural polish.', image: '/doors/carved-door.jpg', w: 376, h: 760, style: 'Classic', finish: 'Natural', material: 'Wood', tabs: ['Wooden', 'Premium'] },
  { id: 'panel', name: 'Modern Panel Door', series: 'Contemporary Series', blurb: 'Clean panels for homes and offices.', image: '/doors/glass-door.jpg', w: 394, h: 760, style: 'Contemporary', finish: 'Matte', material: 'Engineered', tabs: ['Modern'] },
  { id: 'designer', name: 'Designer Door', series: 'Premium Series', blurb: 'Distinctive looks that make an entrance.', image: '/doors/designer-door.jpg', w: 390, h: 760, style: 'Modern', finish: 'Gloss', material: 'WPC', tabs: ['Premium', 'Modern'] },
  { id: 'flush', name: 'Patterned Flush Door', series: 'Classic Series', blurb: 'Smooth, patterned relief for private rooms.', image: '/doors/flush-door.jpg', w: 376, h: 760, style: 'Classic', finish: 'Matte', material: 'Engineered', tabs: ['Wooden'] },
  { id: 'window', name: 'Timber Window', series: 'Signature Series', blurb: 'Daylight, framed in seasoned timber.', image: '/doors/window.jpg', w: 516, h: 760, style: 'Classic', finish: 'Natural', material: 'Wood', tabs: ['Wooden', 'Premium'] },
]

export const FILTER_GROUPS = [
  { key: 'style', label: 'Style', options: ['Modern', 'Classic', 'Contemporary'] },
  { key: 'finish', label: 'Finish', options: ['Matte', 'Gloss', 'Natural'] },
  { key: 'material', label: 'Material', options: ['Wood', 'WPC', 'Engineered'] },
] as const

export const TABS = ['All Doors', 'Premium', 'Wooden', 'Modern'] as const

export type Filters = { style: string | null; finish: string | null; material: string | null }
export const DEFAULT_FILTERS: Filters = { style: 'Modern', finish: 'Natural', material: 'Wood' }
