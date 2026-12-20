const curatedDetails = [
  ['Mor Pankh', 'A circle of peacock feathers in royal blue, green and turquoise. Rows of white pearls follow the crochet out to each scalloped tip.'],
  ['Gulab', 'Raspberry pink and cream form a delicate zigzag around this full, round poshak. A scalloped cream edge finishes the skirt.'],
  ['Tulsi', 'A woollen crochet poshak with a flared skirt, alternating bands of green and cream, and a deep green scalloped border.'],
  ['Van Shringar', 'A mint green dress with a leafy embroidered pattern, framed by a wide green border with gold paisley detailing.'],
  ['Kamal', 'A round pink poshak with soft yellow stripes and a rippled edge. Ask us about the matching cap shown in the photo.'],
  ['Yamuna', 'A soft white crochet dress edged in royal blue. Two tiers of ruffles give this small poshak its shape.'],
  ['Patang', 'A little kite for Laddu Gopal Ji. Green crochet traces the ribs of a white patang, right down to its tassel.'],
  ['Genda', 'Loops of marigold-orange yarn open like petals along the edge of this round poshak. A deep brown border outlines each one.'],
  ['Udaan', 'Rows of little diamonds radiate out into a star. The pointed green border is dotted with tiny white beads.'],
  ['Suraj', 'A sunny yellow band circles a deep red centre, finished with a fine red edge and a bright yellow tie.'],
]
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
    const curated = prefix === 'pos' ? curatedDetails[index] : null
    return {
      id: stem,
      name: curated?.[0] || `${label} Poshak ${String(number).padStart(2, '0')}`,
      category,
      description: curated?.[1] || 'Handmade with care. Enquire on WhatsApp for size, colour and availability.',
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
