import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const outDir = resolve('src/assets/images')

// id, label, monogram, accent [c1, c2], tint
const items = [
  { id: 'gallerywalk', label: 'Gallery Walk', mono: 'GW', accent: ['#A78BFA', '#F472B6'] },
  { id: 'hansei', label: 'HanSei Electronics', mono: 'HE', accent: ['#38BDF8', '#6366F1'] },
  { id: 'peoplecore', label: 'PeopleCore Solutions', mono: 'PC', accent: ['#34D399', '#06B6D4'] },
  { id: 'shopase', label: 'ShopEase', mono: 'SE', accent: ['#F59E0B', '#EF4444'] },
  { id: 'craftbeer', label: 'Craft Beer Crown', mono: 'CB', accent: ['#FBBF24', '#D97706'] },
  { id: 'dolist', label: 'Do-List Manager', mono: 'DL', accent: ['#818CF8', '#8B5CF6'] },
  { id: 'jinlong', label: 'Jinlong Rental', mono: 'JR', accent: ['#2DD4BF', '#0EA5E9'] },
  { id: 'sneat', label: 'Sneat Phone System', mono: 'SP', accent: ['#C084FC', '#EC4899'] },
  { id: 'toothsy', label: 'Toothsy Dental', mono: 'TD', accent: ['#67E8F9', '#3B82F6'] },
  { id: 'springapi', label: 'Spring Boot API', mono: 'SB', accent: ['#4ADE80', '#16A34A'] },
  { id: 'strapicms', label: 'Strapi CMS', mono: 'SC', accent: ['#818CF8', '#4945FF'] },
  { id: 'weatherapp', label: 'Weather App', mono: 'WA', accent: ['#7DD3FC', '#38BDF8'] },
  { id: 'jubha', label: 'Jubha Hospital', mono: 'JH', accent: ['#5EEAD4', '#14B8A6'] },
  { id: 'myungmart', label: 'Myung Mart', mono: 'MM', accent: ['#FDA4AF', '#F43F5E'] },
]

function svg({ label, mono, accent }) {
  const [c1, c2] = accent
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="750" viewBox="0 0 1200 750" fill="none">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1200" y2="750" gradientUnits="userSpaceOnUse">
      <stop stop-color="#0B1020"/><stop offset="1" stop-color="#080B14"/>
    </linearGradient>
    <radialGradient id="g1" cx="0" cy="0" r="1" gradientTransform="translate(960 140) rotate(0) scale(440)" gradientUnits="userSpaceOnUse">
      <stop stop-color="${c1}" stop-opacity="0.45"/><stop offset="1" stop-color="${c1}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="750" fill="url(#bg)"/>
  <rect width="1200" height="750" fill="url(#g1)"/>
  <rect x="90" y="80" width="1020" height="590" rx="22" fill="#0D1424" stroke="rgba(255,255,255,0.08)"/>
  <rect x="90" y="80" width="1020" height="52" rx="22" fill="#111C2E"/>
  <rect x="90" y="110" width="1020" height="22" fill="#111C2E"/>
  <circle cx="122" cy="106" r="6" fill="#FF5F57"/><circle cx="144" cy="106" r="6" fill="#FEBC2E"/><circle cx="166" cy="106" r="6" fill="#28C840"/>
  <rect x="130" y="156" width="150" height="18" rx="9" fill="url(#accent)"/>
  <rect x="820" y="156" width="54" height="12" rx="6" fill="#334155"/>
  <rect x="892" y="156" width="54" height="12" rx="6" fill="#334155"/>
  <rect x="972" y="148" width="98" height="28" rx="14" fill="url(#accent)"/>
  <rect x="130" y="240" width="90" height="14" rx="7" fill="${c2}" fill-opacity="0.85"/>
  <rect x="130" y="282" width="430" height="40" rx="10" fill="#F8FAFC"/>
  <rect x="130" y="334" width="360" height="40" rx="10" fill="url(#accent)"/>
  <rect x="130" y="404" width="440" height="12" rx="6" fill="#334155"/>
  <rect x="130" y="426" width="390" height="12" rx="6" fill="#334155"/>
  <rect x="130" y="472" width="150" height="42" rx="21" fill="url(#accent)"/>
  <rect x="296" y="472" width="130" height="42" rx="21" fill="#1E293B" stroke="rgba(255,255,255,0.08)"/>
  <rect x="640" y="230" width="430" height="370" rx="20" fill="#111C2E" stroke="rgba(255,255,255,0.08)"/>
  <circle cx="855" cy="415" r="118" fill="url(#accent)" fill-opacity="0.16"/>
  <circle cx="855" cy="415" r="80" fill="#0B1220" stroke="url(#accent)" stroke-width="2"/>
  <text x="855" y="440" font-family="Sora, Inter, sans-serif" font-size="52" font-weight="800" fill="url(#accent)" text-anchor="middle">${mono}</text>
  <text x="130" y="600" font-family="Sora, Inter, sans-serif" font-size="26" font-weight="700" fill="#E2E8F0">${label}</text>
</svg>`
}

for (const it of items) {
  writeFileSync(resolve(outDir, `project-${it.id}.svg`), svg(it))
  console.log('wrote', it.id)
}