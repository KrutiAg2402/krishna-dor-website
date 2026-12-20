const ladduVariants = {
  1: ['a'], 2: ['a'], 3: ['a'], 4: ['a', 'b'], 6: ['a'], 7: ['a'],
  9: ['a'], 10: ['a'], 11: ['a'], 12: ['a'], 13: ['a'],
  16: ['a', 'b'], 17: ['a'], 18: ['a', 'b'],
}
const mataVariants = { 1: ['a'], 2: ['a'], 6: ['a'] }
const jugalVariants = { 2: ['a', 'b'] }

function makeProducts({ prefix, folder, count, variants = {}, category, label }) {
  return Array.from({ length: count }, (_, index) => {
    const number = index + 1
    const stem = `${prefix}-${number}`
    const suffixes = variants[number] || []
    return {
      id: stem,
      name: `${label} Poshak ${String(number).padStart(2, '0')}`,
      category,
      description: 'Handmade with care. Enquire on WhatsApp for size, colour and availability.',
      images: [
        `/images/${folder}/${stem}.png`,
        ...suffixes.map((suffix) => `/images/${folder}/${stem}${suffix}.png`),
      ],
      tag: label,
    }
  })
}

export const categories = [
  { id: 'all', label: 'All designs' },
  { id: 'laddu', label: 'Laddu Gopal Ji' },
  { id: 'mata', label: 'Mata Ji' },
  { id: 'jugal', label: 'Jugal Jodi' },
  { id: 'tulsi', label: 'Tulsi Maa' },
]

export const products = [
  ...makeProducts({ prefix: 'pos', folder: 'laddu-gopal-poshak', count: 35, variants: ladduVariants, category: 'laddu', label: 'Laddu Gopal Ji' }),
  ...makeProducts({ prefix: 'mpos', folder: 'mata-poshak', count: 11, variants: mataVariants, category: 'mata', label: 'Mata Ji' }),
  ...makeProducts({ prefix: 'jjpos', folder: 'jugaljodi-poshak', count: 2, variants: jugalVariants, category: 'jugal', label: 'Jugal Jodi' }),
  ...makeProducts({ prefix: 'tmpos', folder: 'tulsimata-poshak', count: 4, category: 'tulsi', label: 'Tulsi Maa' }),
]
