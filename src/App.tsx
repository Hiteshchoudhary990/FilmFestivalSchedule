import { useEffect, useRef, useState } from 'react'

type IconName = 'heart' | 'pin' | 'clock' | 'calendar' | 'chevron' | 'arrow' | 'close' | 'film'

function Icon({ name, size = 18, filled = false }: { name: IconName; size?: number; filled?: boolean }) {
  const marks: Record<IconName, React.ReactNode> = {
    heart: <path d="M20.8 8.6c0 4.4-8.8 9.5-8.8 9.5s-8.8-5.1-8.8-9.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8.8 1.6Z" />,
    pin: <><path d="M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.3" /></>,
    clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5v5l3 1.6" /></>,
    calendar: <><rect x="4" y="6" width="16" height="14" rx="2" /><path d="M8 3.5v5m8-5v5M4 11h16" /></>,
    chevron: <path d="m6 9 6 6 6-6" />,
    arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    film: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M7 3v18M17 3v18M3 8h4m-4 8h4M17 8h4m-4 8h4" /></>,
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{marks[name]}</svg>
}

const venues = [
  { name: 'The Roxy Theater', address: '18 Wyckoff Avenue, Brooklyn, NY' },
  { name: 'Glasshouse Cinema', address: '42 Bogart Street, Brooklyn, NY' },
  { name: 'Studio 04', address: '56 Wilson Avenue, Brooklyn, NY' },
]

const regions = [
  { name: 'Maharashtra', place: 'Mumbai', point: [129, 275], language: 'Marathi, Malayalam & Hindi', note: 'From crowded local trains to quiet rehearsal rooms, these films find intimacy in the everyday rhythms of Mumbai.' },
  { name: 'Central India', place: 'Madhya Pradesh', point: [197, 215], language: 'Hindi', note: 'A railway mix-up in a fictional rural setting turns a familiar journey into a story about freedom and identity.' },
  { name: 'West Bengal', place: 'Bengal countryside', point: [302, 211], language: 'Bengali', note: 'Satyajit Ray’s debut finds wonder and heartbreak in the small moments of a family’s life in rural Bengal.' },
  { name: 'Gujarat', place: 'Kutch', point: [102, 211], language: 'Gujarati', note: 'Against the dry landscape of Kutch, a group of women find a moment of freedom in a forbidden dance.' },
]

const indianFilms = [
  { title: 'All We Imagine as Light', country: 'India', runtime: 118, category: 'Narrative Feature', color: 'rose', director: 'Payal Kapadia', year: 2024, language: 'Malayalam & Hindi', region: 0, synopsis: 'Two nurses and a hospital cook navigate work, love, and loneliness in Mumbai. A journey to the coast makes space for longings the city rarely lets them voice.' },
  { title: 'Laapataa Ladies', country: 'India', runtime: 122, category: 'Narrative Feature', color: 'rose', director: 'Kiran Rao', year: 2024, language: 'Hindi', region: 1, synopsis: 'Two young brides are accidentally swapped on a train. As their families search for them, each woman gets a chance to imagine a different life.' },
  { title: 'The Lunchbox', country: 'India', runtime: 104, category: 'Narrative Feature', color: 'rose', director: 'Ritesh Batra', year: 2013, language: 'Hindi', region: 0, synopsis: 'A misdelivered lunchbox starts a correspondence between a lonely housewife and a widowed office worker in Mumbai.' },
  { title: 'The Disciple', country: 'India', runtime: 128, category: 'Narrative Feature', color: 'rose', director: 'Chaitanya Tamhane', year: 2020, language: 'Marathi', region: 0, synopsis: 'A Hindustani classical vocalist begins to question whether years of devotion to his teacher and tradition can make him the artist he hopes to become.' },
  { title: 'Pather Panchali', country: 'India', runtime: 125, category: 'Narrative Feature', color: 'rose', director: 'Satyajit Ray', year: 1955, language: 'Bengali', region: 2, synopsis: 'Apu and his sister Durga explore the fields and lanes of their Bengali village while their family struggles to make ends meet.' },
  { title: 'Hellaro', country: 'India', runtime: 121, category: 'Narrative Feature', color: 'rose', director: 'Abhishek Shah', year: 2019, language: 'Gujarati', region: 3, synopsis: 'In a village in Kutch, a group of women encounter a drummer and reclaim the joy of garba, a dance they have been forbidden to perform.' },
]

const films = [
  { title: 'When the Pines Go Quiet', country: 'USA', runtime: 108, category: 'Narrative Feature', color: 'rose', director: 'Mara Ellis', synopsis: 'Returning to her hometown after a decade away, a field recordist follows a peculiar silence deep into the woods. A patient, haunting portrait of a place that remembers what its people would rather forget.' },
  { title: 'Sunset on Alameda', country: 'USA', runtime: 92, category: 'Documentary', color: 'amber', director: 'Gabriel Reyes', synopsis: 'On a slow drive down Alameda Street, the people who have made their lives along it tell the story of a Los Angeles seldom seen on screen.' },
  { title: 'Blue Hour', country: 'South Korea', runtime: 104, category: 'Narrative Feature', color: 'rose', director: 'Han Seo-yun', synopsis: 'Two strangers share a late-night ride across Seoul, trading fragments of their lives as the city slips from neon into morning.' },
  { title: 'Signals from Nowhere', country: 'Canada', runtime: 83, category: 'Experimental', color: 'violet', director: 'Camille Laurent', synopsis: 'Field recordings and radio transmissions trace a speculative conversation between a remote observatory and an unknown listener.' },
  { title: 'A Field in Summer', country: 'France', runtime: 96, category: 'Narrative Feature', color: 'rose', director: 'Léa Mercier', synopsis: 'During one long summer in rural France, a young woman discovers that tending a neglected field brings her closer to a family she barely knows.' },
  { title: 'Concrete Dreams', country: 'UK', runtime: 74, category: 'Documentary', color: 'amber', director: 'Elliot James', synopsis: 'An intimate black-and-white study of the people who move through, work in, and make homes inside Britain’s most unlikely buildings.' },
  ...indianFilms,
]
const indiaOffset = films.length - indianFilms.length

const timeSlots = [
  { time: '11:00', period: 'AM', label: 'Late Morning' },
  { time: '2:00', period: 'PM', label: 'Afternoon' },
  { time: '6:30', period: 'PM', label: 'Evening' },
]

function festivalDates() {
  const now = new Date()
  const start = (year: number) => {
    const october = new Date(year, 9, 1)
    return new Date(year, 9, 15 + (5 - october.getDay() + 7) % 7)
  }
  let first = start(now.getFullYear())
  if (now >= new Date(first.getFullYear(), 9, first.getDate() + 3)) first = start(now.getFullYear() + 1)
  return [0, 1, 2].map((offset) => new Date(first.getFullYear(), 9, first.getDate() + offset))
}

const dates = festivalDates()
const shortDay = new Intl.DateTimeFormat('en-US', { weekday: 'short' })
const longDay = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
const shortMonth = new Intl.DateTimeFormat('en-US', { month: 'short' })
const dateRange = `${shortMonth.format(dates[0])} ${dates[0].getDate()}–${dates[2].getDate()}, ${dates[0].getFullYear()}`
const indiaScreenings = [
  [0, 2, 0], [0, 0, 2], [1, 0, 2], [1, 1, 0], [2, 2, 1], [2, 1, 1],
].map(([day, slot, venue], index) => ({ id: `india-${index}`, day, slot, venue, film: indiaOffset + index }))
const screenings = [
  ...[
  [[0, 0], [1, 1], [2, 0], [3, 2], [4, 1], [5, 2]],
  [[4, 0], [3, 1], [1, 2], [0, 1], [5, 0], [2, 2]],
  [[5, 1], [2, 2], [4, 2], [1, 0], [3, 0], [0, 1]],
  ].flatMap((day, dayIndex) => day.map(([film, venue], i) => ({ id: `${dayIndex}-${i}`, day: dayIndex, slot: Math.floor(i / 2), film, venue }))),
  ...indiaScreenings,
]
type Screening = (typeof screenings)[number]

const badgeColors: Record<string, string> = {
  rose: 'bg-[#f6e7e8] text-[#752d3b]',
  amber: 'bg-[#f4ebda] text-[#654620]',
  violet: 'bg-[#eee8f4] text-[#534167]',
}

function BrandMark() {
  return <svg aria-hidden="true" width="37" height="37" viewBox="0 0 40 40" fill="none"><rect width="40" height="40" rx="4" fill="#691f2d" /><path d="M7 20c7.5-12 18.5-12 26 0-7.5 12-18.5 12-26 0Z" stroke="#fff2e2" strokeWidth="1.4" /><circle cx="20" cy="20" r="4.5" stroke="#fff2e2" strokeWidth="1.4" /><path d="M20 7v5m0 16v5" stroke="#fff2e2" strokeWidth="1.4" /></svg>
}

function HeroArtwork() {
  return <svg aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 h-full w-[64%] opacity-30 sm:opacity-100" viewBox="0 0 730 300" preserveAspectRatio="xMaxYMid slice" fill="none">
    <defs>
      <pattern id="grain" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M1 1h.6M3.5 3.5h.6" stroke="#e2a18f" strokeOpacity=".38" strokeWidth=".7" /></pattern>
      <pattern id="lines" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(36)"><path d="M0 0v5" stroke="#e5a491" strokeOpacity=".42" strokeWidth="1" /></pattern>
      <pattern id="perfs" width="25" height="16" patternUnits="userSpaceOnUse"><rect x="4" y="4" width="13" height="7" rx="1.5" fill="#e0a18f" fillOpacity=".58" /></pattern>
      <radialGradient id="lens"><stop stopColor="#b56060" /><stop offset="1" stopColor="#7a2c3d" /></radialGradient>
      <linearGradient id="blend"><stop stopColor="#5a202c" /><stop offset="1" stopColor="#5a202c" stopOpacity="0" /></linearGradient>
    </defs>
    <path d="M120 300 420 0h310v300Z" fill="url(#grain)" />
    <path d="M226 300 526 0h204v300Z" fill="#713041" />
    <path d="M244 300 544 0h186v300Z" fill="url(#lines)" />
    <g transform="translate(506 153)">
      <circle r="222" fill="#652534" stroke="#cc8178" strokeOpacity=".58" />
      <circle r="203" fill="url(#lines)" stroke="#d18c80" strokeOpacity=".65" />
      <circle r="180" fill="#733242" stroke="#ca8078" />
      <circle r="169" fill="url(#grain)" stroke="#d58c7d" strokeOpacity=".62" />
      <circle r="147" fill="url(#lens)" stroke="#e0a18f" strokeOpacity=".72" />
      <circle r="131" fill="url(#grain)" stroke="#e0a18f" strokeOpacity=".58" />
      <circle r="110" stroke="#e0a18f" strokeOpacity=".56" />
      <circle r="85" stroke="#e0a18f" strokeOpacity=".53" />
      <path d="M-222 0h444M0-222v444M-157-157l314 314m0-314-314 314" stroke="#e3a592" strokeOpacity=".48" />
      <path d="M-125 0C-72-71 72-71 125 0 72 71-72 71-125 0Z" fill="#632635" stroke="#efbba7" strokeWidth="1.4" />
      <circle r="41" fill="#a65657" stroke="#efbba7" /><circle r="28" fill="#572330" stroke="#efbba7" /><circle r="10" fill="#edb9a4" />
      <path d="M-6-67H6M0-73v12m-6 128H6m-6-6v12" stroke="#efbba7" />
    </g>
    <rect x="710" width="20" height="300" fill="#4f1c27" />
    <rect x="710" width="20" height="300" fill="url(#perfs)" />
    <path d="M709 0v300" stroke="#d48e80" />
    <rect width="255" height="300" fill="url(#blend)" />
  </svg>
}

function Still({ film, className }: { film: number; className: string }) {
  const [failed, setFailed] = useState(false)
  return <div className={`relative grid place-items-center overflow-hidden bg-wine text-paper ${className}`}>
    {failed ? <Icon name="film" size={28} /> : <img src={`/stills/still-${film}.webp`} alt="" onError={() => setFailed(true)} className="h-full w-full object-cover" />}
  </div>
}

const featureButton = 'inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-[4px] bg-wine px-4 py-2 text-sm font-bold text-white hover:bg-[#4e1722]'

function IndiaInvite({ resetRegion }: { resetRegion: () => void }) {
  return <aside className="relative mt-4 grid overflow-hidden rounded-[5px] border border-line bg-card sm:grid-cols-[156px_1fr] md:grid-cols-[215px_1fr]">
    <Still film={indiaOffset} className="h-30 sm:h-full sm:min-h-35 [&>img]:absolute [&>img]:inset-0" />
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-4 sm:px-6">
      <div>
        <p className="text-sm font-bold tracking-[.13em] text-wine uppercase">New / Country spotlight</p>
        <h2 className="mt-0.5 font-display text-[30px] leading-tight tracking-tight">Indian Cinema</h2>
        <p className="mt-1 text-sm text-muted">Six films, from the streets of Mumbai to the salt flats of Kutch.</p>
      </div>
      <a href="#indian-cinema" onClick={resetRegion} className={featureButton}>Explore the spotlight <Icon name="arrow" size={17} /></a>
    </div>
  </aside>
}

function IndiaCinema({ region, setRegion, open }: { region: number | null; setRegion: (region: number | null) => void; open: (screening: Screening) => void }) {
  const visibleFilms = indianFilms.map((film, index) => ({ ...film, index })).filter((film) => region === null || film.region === region)
  return <>
    <section className="relative isolate mt-5 grid overflow-hidden rounded-[5px] bg-[#54212b] text-[#fff2e2] sm:mt-8 md:min-h-[370px] md:grid-cols-[1fr_1fr]">
      <div className="relative z-10 flex flex-col items-start justify-center px-6 py-9 sm:px-10 lg:px-12">
        <p className="flex items-center gap-2.5 text-sm font-bold tracking-[.15em] uppercase"><span className="h-px w-6 bg-[#e2a18f]" /> 01 / Country spotlight</p>
        <h1 className="mt-3 font-display text-[clamp(3.6rem,8vw,7.4rem)] leading-[.84] tracking-[-.07em]">Indian <em className="block text-[#f2b6a0]">Cinema</em></h1>
        <p className="mt-5 max-w-[34ch] text-sm leading-relaxed sm:text-base">Six films spanning seven decades, from Ray’s rural Bengal to Kapadia’s Mumbai after dark.</p>
        <a href="#cinema-atlas" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded border border-[#db9589] px-3.5 text-sm font-semibold hover:bg-[#713041]"><Icon name="pin" size={16} /> Explore the India map <Icon name="arrow" size={16} /></a>
      </div>
      <div className="relative min-h-[170px] sm:min-h-[215px]">
        <Still film={indiaOffset} className="absolute inset-0 [&>img]:absolute [&>img]:inset-0" />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-[#54212b]/75 via-transparent to-black/70 md:bg-linear-to-r" />
        <span className="absolute right-4 bottom-4 rounded-sm bg-[#35191d] px-2.5 py-1.5 font-mono text-xs tracking-[.12em] uppercase sm:right-5">Fig. 02 / Mumbai after dark</span>
      </div>
    </section>
    <section aria-labelledby="india-lineup" className="mt-7 pb-10 sm:mt-9">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
        <div>
          <p className="text-sm font-bold tracking-[.14em] text-wine uppercase">Afterframe selects / India</p>
          <h2 id="india-lineup" className="mt-1 font-display text-[clamp(2rem,4vw,3.5rem)] leading-none tracking-[-.055em]">The Indian lineup</h2>
        </div>
        <p aria-live="polite" className="text-sm text-muted">{visibleFilms.length} {visibleFilms.length === 1 ? 'film' : 'films'} / Curated selection</p>
      </div>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter Indian films by region">
        {[{ name: 'All regions', id: null }, ...regions.map((item, id) => ({ name: item.name, id }))].map((item) => <button key={item.name} aria-pressed={region === item.id} onClick={() => setRegion(item.id)} className={`min-h-11 cursor-pointer rounded-[4px] border px-3.5 text-sm font-bold ${region === item.id ? 'border-wine bg-wine text-white' : 'border-line bg-card text-wine hover:bg-[#f5e9e8]'}`}>{item.name}</button>)}
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibleFilms.map((film) => {
          const screening = indiaScreenings[film.index]
          return <article key={film.title} className="relative flex min-w-0 flex-col overflow-hidden rounded-[5px] border border-line bg-card hover:border-[#b69796]">
            <Still film={screening.film} className="aspect-[16/9] [&>img]:absolute [&>img]:inset-0" />
            <div className="flex flex-1 flex-col px-4 pt-4 pb-3.5 sm:px-5">
              <p className="text-sm font-bold tracking-wider text-wine uppercase">{regions[film.region].name} / {film.year}</p>
              <h3 className="mt-1 font-display text-[27px] leading-tight font-semibold tracking-[-.045em]">{film.title}</h3>
              <p className="mt-1.5 text-sm text-muted">{film.director} · {film.language} · {film.runtime} min</p>
              <div className="mt-auto pt-3">
                <button onClick={() => open(screening)} aria-label={`View screening for ${film.title}`} className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 border-t border-line text-left text-sm font-bold text-wine after:absolute after:inset-0 after:rounded-[5px] focus-visible:after:outline-2 focus-visible:after:-outline-offset-2">View screening <Icon name="arrow" size={17} /></button>
              </div>
            </div>
          </article>
        })}
      </div>
      <p className="mt-4 text-sm text-muted">Artwork inspired by the films; not official stills.</p>
    </section>
  </>
}

function IndiaMap({ active }: { active: number }) {
  const outline = 'M136 32l20 3 18 13 26 4 18 19-8 16 11 17-8 14 14 19 26 21 33 13 28 3 14-9 13 3 13-16 20-4 12-15 18-3 15-11 15 5-5 15-17 9-7 15-16 2-4 23-17 16-6 20-12-7-3-22-15 1-7-11-17 5-26-7 0 12-9 9 5 16-10 15-11 4-14 13-16 10-18 16-9 13-3 20-14 15-11 21-15 20-13 5-12-17-11-24-14-21-9-22-10-19-6-24-9-14-4-19-14 5-10-8-13-2-11-13 12-6-20-7-9-15 16-11 18 3 17-13 14-16 11-14 8-17-9-15 5-14-13-17 6-14-5-15z'
  return <svg viewBox="40 12 410 410" role="img" aria-label={`Illustrated map of India with ${regions[active].name} highlighted`} className="mx-auto block h-auto w-full max-w-[520px]">
    <defs>
      <pattern id="atlas-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0v24" fill="none" stroke="#c99386" strokeOpacity=".26" /></pattern>
      <pattern id="atlas-land" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".7" fill="#713041" fillOpacity=".24" /></pattern>
      <clipPath id="atlas-outline"><path d={outline} /></clipPath>
    </defs>
    <rect x="40" y="12" width="410" height="410" fill="url(#atlas-grid)" />
    <circle cx="243" cy="216" r="162" fill="none" stroke="#ca9084" strokeOpacity=".56" strokeDasharray="3 7" />
    <path d={outline} fill="#edbba2" stroke="#ffe0c6" strokeWidth="2" strokeLinejoin="round" />
    <path d={outline} fill="url(#atlas-land)" />
    <g clipPath="url(#atlas-outline)" fill="none" stroke="#8a4651" strokeWidth="1" strokeOpacity=".55">
      <path d="m94 163 34 17 33 6 37-10 23 8 33-4 23 10 25-4m-202 42 41-9 30 13 33-11 28 11 38-8 26 11m-172 32 34-6 30 12 22 19 32-5m-94 25 26-2 30 15 19-7m-81-143 24-16 10-27 24-16m-43 84 14 28-8 30 12 33m28-135 3 30-14 27 11 30-7 36m45-103 13 30-15 35" />
    </g>
    <path d="m363 320 2 6m2 7 2 5m2 7 1 4m4 9 2 4m-272-21 2 4m-1 8 1 3" fill="none" stroke="#edbba2" strokeWidth="2" strokeLinecap="round" />
    <path d="M384 67v38m-19-19h38m-25 6 12-12m-12 0 12 12" fill="none" stroke="#edbba2" strokeWidth="1.2" />
    <text x="384" y="61" textAnchor="middle" fill="#ffe0c6" fontSize="14" fontFamily="monospace">N</text>
    {regions.map(({ point: [x, y], name }, index) => <g key={name}>
      {active === index && <circle cx={x} cy={y} r="20" fill="#691f2d" fillOpacity=".22" stroke="#691f2d" strokeWidth="1.5" />}
      <circle cx={x} cy={y} r="13" fill={active === index ? '#691f2d' : '#fff0df'} stroke="#691f2d" strokeWidth="1.5" />
      <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fill={active === index ? '#ffffff' : '#691f2d'} fontSize="13" fontWeight="700" fontFamily="monospace">{index + 1}</text>
    </g>)}
  </svg>
}

function CinemaAtlas({ active, setActive, chooseRegion }: { active: number; setActive: (region: number) => void; chooseRegion: (region: number) => void }) {
  const location = regions[active]
  const titles = indianFilms.filter((film) => film.region === active)
  return <section className="pt-7 pb-10 sm:pt-10">
    <div className="pb-5">
      <p className="text-sm font-bold tracking-[.14em] text-wine uppercase">02 / Country spotlight</p>
      <h1 className="mt-1 font-display text-[clamp(2.5rem,7vw,5.7rem)] leading-[.95] tracking-[-.065em]">Cinema <em className="text-wine">Atlas</em></h1>
      <p className="mt-3 max-w-[58ch] text-base text-muted">Explore the places and languages behind the Indian lineup. Select a region to see the films connected to it.</p>
    </div>
    <div className="grid overflow-hidden rounded-[5px] border border-line bg-card lg:grid-cols-[1.2fr_1fr]">
      <figure className="grid content-center bg-[#54212b] p-4 text-[#fff2e2] sm:p-6">
        <figcaption className="flex flex-wrap justify-between gap-x-4 gap-y-1 font-mono text-xs font-bold tracking-[.12em] uppercase"><span>Fig. 03 / India</span><span>Illustrated map · Not to scale</span></figcaption>
        <IndiaMap active={active} />
      </figure>
      <div className="min-w-0 px-5 py-5 sm:px-7 sm:py-7">
        <h2 className="font-display text-3xl tracking-tight">Explore by region</h2>
        <div role="group" aria-label="Select a region on the map" className="mt-3 grid gap-2 sm:grid-cols-2">
          {regions.map((item, index) => <button key={item.name} aria-pressed={index === active} onClick={() => setActive(index)} className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-[4px] border px-2.5 py-1.5 text-left text-sm font-semibold ${index === active ? 'border-wine bg-wine text-white' : 'border-line text-wine hover:bg-[#f5e9e8]'}`}>
            <span className={`grid size-6 shrink-0 place-items-center rounded-full text-xs font-bold ${index === active ? 'bg-paper text-wine' : 'bg-[#f1e4e4]'}`}>{index + 1}</span>{item.name}
          </button>)}
        </div>
        <div className="mt-5 border-t border-line pt-4" aria-live="polite">
          <p className="text-sm font-bold tracking-wider text-wine uppercase">{location.place} / {titles.length} {titles.length === 1 ? 'film' : 'films'}</p>
          <h3 className="mt-1 font-display text-3xl tracking-tight">{location.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{location.note}</p>
          <p className="mt-2 text-sm font-semibold text-wine">Languages: {location.language}</p>
          <ul className="mt-3 space-y-1 text-sm font-semibold">{titles.map((film) => <li key={film.title}>{film.title}</li>)}</ul>
        </div>
        <a href="#indian-cinema" onClick={() => chooseRegion(active)} className={`${featureButton} mt-4`}>See films from this region <Icon name="arrow" size={16} /></a>
      </div>
    </div>
  </section>
}

function ScreeningCard({ screening, saved, toggle, open }: { screening: Screening; saved: boolean; toggle: () => void; open: () => void }) {
  const film = films[screening.film]
  return <article className="relative flex min-h-[139px] min-w-0 overflow-hidden rounded-[5px] border border-line bg-card hover:border-[#b69796]">
    <Still className="w-[28%] max-w-[156px] shrink-0 self-stretch [&>img]:absolute [&>img]:inset-0" film={screening.film} />
    <div className="min-w-0 flex-1 px-3 py-3.5 pr-12 sm:pl-4 lg:pl-5">
      <span className={`inline-block rounded-[3px] px-2 py-0.5 text-xs leading-5 font-semibold ${badgeColors[film.color]}`}>{film.category}</span>
      <h3 className="mt-1 font-display text-[22px] leading-[1.12] font-semibold tracking-[-0.035em] xl:text-[25px]">
        <button onClick={open} className="cursor-pointer text-left after:absolute after:inset-0 after:rounded-[5px] focus-visible:after:outline-2 focus-visible:after:-outline-offset-2">{film.title}</button>
      </h3>
      <p className="mt-1 flex flex-wrap items-center gap-x-2 text-sm text-muted"><span>{film.country}</span><span aria-hidden="true">·</span><span>{film.runtime} min</span></p>
      <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-wine"><Icon name="pin" size={15} />{venues[screening.venue].name}</p>
    </div>
    <button type="button" title={saved ? 'Remove from My Schedule' : 'Add to My Schedule'} aria-label={`${saved ? 'Remove' : 'Save'} ${film.title} ${saved ? 'from' : 'to'} My Schedule`} aria-pressed={saved} onClick={toggle} className={`absolute top-2 right-2 grid size-11 cursor-pointer place-items-center rounded-full text-wine hover:bg-[#f1e4e4] ${saved ? 'bg-[#f3e5e6]' : ''}`}><Icon name="heart" size={21} filled={saved} /></button>
  </article>
}

function ScreeningDetails({ screening, saved, close, toggle }: { screening: Screening; saved: boolean; close: () => void; toggle: () => void }) {
  const modal = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = modal.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])
  const film = films[screening.film]
  const spotlight = indianFilms[screening.film - indiaOffset]
  const venue = venues[screening.venue]
  const slot = timeSlots[screening.slot]
  return <dialog ref={modal} aria-labelledby="screening-title" onCancel={close} onClick={(event) => { if (event.target === event.currentTarget) close() }} className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-auto rounded-lg bg-card p-0 text-ink shadow-xl backdrop:bg-[#27171bc0]">
    <div className="relative">
      <Still film={screening.film} className="h-36 sm:h-48" />
      <button autoFocus aria-label="Close screening details" onClick={close} className="absolute top-3 right-3 grid size-11 cursor-pointer place-items-center rounded-full bg-paper text-wine hover:bg-white"><Icon name="close" /></button>
      <div className="space-y-4 px-6 py-6 sm:px-8">
        <div><span className={`rounded-[3px] px-2 py-1 text-xs font-semibold ${badgeColors[film.color]}`}>{spotlight ? 'Indian Cinema Spotlight' : film.category}</span><h2 id="screening-title" className="mt-2 font-display text-4xl leading-tight tracking-tight">{film.title}</h2><p className="mt-1 text-sm text-muted">Directed by {film.director} · {film.country} · {film.runtime} min{spotlight && ` · ${spotlight.year} · ${spotlight.language}`}</p></div>
        <p className="text-[15px] leading-relaxed">{film.synopsis}</p>
        <div className="space-y-1 border-t border-line pt-4 text-sm">
          <p className="flex items-center gap-2"><Icon name="clock" />{longDay.format(dates[screening.day])}, {slot.time} {slot.period} ET</p>
          <p className="flex items-center gap-2 font-semibold"><Icon name="pin" />{venue.name}</p>
          <p className="pl-[26px] text-muted">{venue.address}</p>
        </div>
        <button aria-pressed={saved} onClick={toggle} className="flex min-h-11 cursor-pointer items-center gap-2 rounded bg-wine px-4 text-sm font-semibold text-white hover:bg-[#4e1722]"><Icon name="heart" filled={saved} />{saved ? 'Remove from My Schedule' : 'Save to My Schedule'}</button>
      </div>
    </div>
  </dialog>
}

function readFavorites(): string[] {
  try {
    const stored: unknown = JSON.parse(sessionStorage.getItem('afterframe-favorites') ?? '[]')
    return Array.isArray(stored) ? screenings.filter((item) => stored.includes(item.id)).map((item) => item.id) : []
  } catch { return [] }
}

const festivalNav = [
  { id: 'program', label: 'Program' },
  { id: 'indian-cinema', label: 'Indian Cinema' },
  { id: 'cinema-atlas', label: 'Cinema Atlas' },
  { id: 'saved', label: 'My Schedule' },
] as const
type View = (typeof festivalNav)[number]['id']
function readView(): View {
  return festivalNav.find(({ id }) => `#${id}` === window.location.hash)?.id ?? 'program'
}

export default function App() {
  const [day, setDay] = useState(0)
  const [venue, setVenue] = useState('all')
  const [view, setView] = useState(readView)
  const [region, setRegion] = useState<number | null>(null)
  const [atlasRegion, setAtlasRegion] = useState(0)
  const [favorites, setFavorites] = useState(readFavorites)
  const [selected, setSelected] = useState<Screening | null>(null)
  const previousFocus = useRef<HTMLElement | null>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const main = useRef<HTMLElement>(null)

  useEffect(() => {
    try { sessionStorage.setItem('afterframe-favorites', JSON.stringify(favorites)) } catch { /* The schedule still works without storage. */ }
  }, [favorites])

  useEffect(() => {
    const onNavigate = () => {
      setView(readView())
      setVenue('all')
      window.scrollTo(0, 0)
      requestAnimationFrame(() => main.current?.focus({ preventScroll: true }))
    }
    window.addEventListener('hashchange', onNavigate)
    return () => window.removeEventListener('hashchange', onNavigate)
  }, [])

  const toggle = (id: string) => setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  const openScreening = (screening: Screening) => {
    previousFocus.current = document.activeElement as HTMLElement
    setSelected(screening)
  }
  const visible = screenings.filter((item) => (view === 'program' ? item.day === day : favorites.includes(item.id)) && (venue === 'all' || item.venue === Number(venue)))

  return (
    <>
      <header className="border-b border-line bg-card">
        <div className="mx-auto flex min-h-[72px] max-w-[1440px] flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2 sm:px-8 lg:px-14">
          <a href="#program" aria-label="Afterframe Film Festival, open program" className="flex min-h-11 items-center gap-2.5 text-left text-wine">
            <BrandMark />
            <span><span className="block font-display text-[23px] leading-[.94] font-bold tracking-[-0.045em]">afterframe</span><span className="mt-1 block text-xs leading-none font-bold tracking-[.15em] uppercase">Film Festival</span></span>
          </a>
          <nav aria-label="Festival" className="flex flex-wrap items-center gap-x-1 gap-y-0.5 sm:gap-x-3">
            {festivalNav.map(({ id, label }) => <a key={id} href={`#${id}`} aria-current={view === id ? 'page' : undefined} onClick={id === 'indian-cinema' ? () => setRegion(null) : undefined} className={`flex min-h-11 items-center gap-1.5 rounded-[4px] px-2.5 text-sm font-semibold sm:px-3 ${id === 'saved' ? `border ${view === id ? 'border-wine bg-wine text-white' : 'border-[#d8c2c4] text-wine hover:bg-[#f5e9e8]'}` : view === id ? 'text-wine underline decoration-[1.5px] underline-offset-8' : 'text-muted hover:text-wine'}`}>
              {id === 'saved' && <Icon name="heart" size={17} filled={view === id} />}{label}
              {id === 'saved' && <span className={`grid min-w-5 place-items-center rounded-full px-1 py-0.5 text-xs leading-4 ${view === id ? 'bg-paper text-wine' : 'bg-[#f1e4e4]'}`}>{favorites.length}</span>}
            </a>)}
          </nav>
        </div>
      </header>
      <main ref={main} tabIndex={-1} className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
        {view === 'indian-cinema' ? <IndiaCinema region={region} setRegion={setRegion} open={openScreening} />
        : view === 'cinema-atlas' ? <CinemaAtlas active={atlasRegion} setActive={setAtlasRegion} chooseRegion={setRegion} />
        : <>
        <section className="relative isolate mt-5 flex min-h-[294px] items-center overflow-hidden rounded-[5px] bg-[#5a202c] text-[#fff2e2] sm:mt-8">
          <HeroArtwork />
          <div className="relative w-full px-6 py-7 sm:px-10 lg:px-12">
            <p className="flex items-center gap-2.5 text-sm font-semibold tracking-[.13em] uppercase"><span className="h-px w-6 shrink-0 bg-[#e2a18f]" /> Independent cinema · 08th edition</p>
            <h1 className="mt-3 font-display text-[clamp(3rem,6vw,5.8rem)] leading-[.86] font-medium tracking-[-.065em]">{view === 'saved' ? 'My' : 'Festival'} <em className="block font-normal text-[#efb39e]">{view === 'saved' ? 'Schedule' : 'Program'}</em></h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium">
              <span className="flex items-center gap-2"><Icon name="calendar" size={16} />{dateRange}</span>
              <span className="hidden h-1 w-1 rounded-full bg-[#e3a690] sm:block" />
              <span className="flex items-center gap-2"><Icon name="pin" size={16} />Brooklyn, NY</span>
            </div>
          </div>
          <span aria-hidden="true" className="absolute right-10 bottom-5 hidden font-mono text-xs tracking-[.18em] text-[#ffe2ce] lg:block">FIG. 01 / PERSISTENCE OF VISION</span>
        </section>

        {view === 'program' && <IndiaInvite resetRegion={() => setRegion(null)} />}
        {view === 'program' && <section aria-label="Festival dates" className="mt-6 grid grid-cols-3 overflow-hidden rounded-[5px] border border-line bg-card">
          {dates.map((date, index) => <button type="button" aria-pressed={day === index} key={date.toISOString()} onClick={() => setDay(index)} className={`flex min-h-[69px] cursor-pointer flex-col items-center justify-center gap-0.5 px-2 py-2 text-center focus-visible:-outline-offset-4 sm:flex-row sm:gap-2.5 ${day === index ? 'bg-wine text-[#fff2e2]' : 'text-wine hover:bg-[#f3e8e6]'} ${index > 0 ? 'border-l border-line' : ''}`}>
            <span className="text-sm font-bold tracking-[.13em] uppercase">{shortDay.format(date)}</span><span className="font-display text-2xl font-semibold tracking-tight sm:text-[29px]">{shortMonth.format(date)} {date.getDate()}</span>
          </button>)}
        </section>}

        <section aria-labelledby="schedule-heading" className="mt-7 pb-10 sm:mt-8">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 border-b border-line pb-3.5">
            <div>
              <p className="text-sm font-bold tracking-[.14em] text-wine uppercase">{view === 'program' ? `Day 0${day + 1} / Schedule` : 'Your festival lineup'}</p>
              <h2 ref={heading} tabIndex={-1} id="schedule-heading" className="mt-1 font-display text-[clamp(2rem,3.6vw,3.25rem)] leading-none font-medium tracking-[-.055em]">{view === 'program' ? longDay.format(dates[day]) : 'My Schedule'}</h2>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <p aria-live="polite" className="text-sm text-muted">{visible.length} {visible.length === 1 ? 'screening' : 'screenings'}</p>
              <label className="relative flex items-center rounded-[4px] border border-line bg-card text-wine">
                <span className="pointer-events-none absolute left-3"><Icon name="pin" size={16} /></span>
                <select aria-label="Filter by venue" value={venue} onChange={(event) => setVenue(event.target.value)} className="min-h-11 w-[192px] cursor-pointer appearance-none rounded-[4px] bg-transparent py-2 pr-7 pl-9 text-sm font-semibold">
                  <option value="all">All venues</option>
                  {venues.map((item, index) => <option key={item.name} value={index}>{item.name}</option>)}
                </select>
                <span className="pointer-events-none absolute right-2.5"><Icon name="chevron" size={14} /></span>
              </label>
            </div>
          </div>
          {visible.length === 0 ? <div className="mt-4 rounded-[5px] border border-line bg-card px-5 py-10 text-center">
            <div className="mx-auto mb-3 grid size-11 place-items-center rounded-full bg-[#f3e5e6] text-wine"><Icon name={venue === 'all' ? 'heart' : 'pin'} size={22} /></div>
            <h3 className="font-display text-2xl font-semibold">{venue !== 'all' ? 'No screenings at this venue' : 'No favorites yet'}</h3>
            <p className="mt-1 text-sm text-muted">{venue !== 'all' ? 'Try a different venue or see the full list.' : 'Tap the heart on a screening to add it here.'}</p>
            {venue !== 'all' ? <button onClick={() => setVenue('all')} className={`${featureButton} mt-4`}>Show all venues <Icon name="arrow" size={16} /></button> : <a href="#program" className={`${featureButton} mt-4`}>Browse the program <Icon name="arrow" size={16} /></a>}
          </div> : dates.map((date, dayIndex) => {
            const dayScreenings = visible.filter((item) => item.day === dayIndex)
            if (!dayScreenings.length) return null
            return <div key={date.toISOString()}>
              {view === 'saved' && <h3 className="border-b border-line pt-5 pb-2 font-display text-2xl font-semibold">{longDay.format(date)}</h3>}
              {timeSlots.map((slot, slotIndex) => {
                const items = dayScreenings.filter((item) => item.slot === slotIndex)
                if (!items.length) return null
                return <div key={slot.time} className="grid gap-2.5 border-b border-line py-3.5 last:border-b-0 md:grid-cols-[112px_minmax(0,1fr)] md:gap-4 xl:grid-cols-[137px_minmax(0,1fr)]">
                  <div className="flex flex-wrap items-center gap-x-2 md:block md:pt-2">
                    <p className="flex items-baseline gap-1.5 text-wine"><span className="font-display text-[29px] leading-none font-semibold tracking-[-.04em]">{slot.time}</span><span className="text-xs font-bold tracking-wider">{slot.period}</span></p>
                    <p className="text-sm text-muted md:mt-1.5">{slot.label}</p>
                  </div>
                  <div className="grid auto-rows-fr gap-3 lg:grid-cols-2 lg:gap-4">
                    {items.map((item) => <ScreeningCard key={item.id} screening={item} saved={favorites.includes(item.id)} toggle={() => {
                      if (view === 'saved' && favorites.includes(item.id)) heading.current?.focus()
                      toggle(item.id)
                    }} open={() => openScreening(item)} />)}
                  </div>
                </div>
              })}
            </div>
          })}
        </section>
        </>}
      </main>
      <footer className="border-t border-line bg-card"><div className="mx-auto flex max-w-[1440px] flex-wrap justify-between gap-2 px-4 py-5 text-sm text-muted sm:px-8 lg:px-14"><p>Afterframe Film Festival · Brooklyn, NY</p><p>All screening times are Eastern Time.</p></div></footer>
      {selected && <ScreeningDetails screening={selected} saved={favorites.includes(selected.id)} close={() => {
        setSelected(null)
        requestAnimationFrame(() => {
          if (previousFocus.current?.isConnected) previousFocus.current.focus()
          else heading.current?.focus()
        })
      }} toggle={() => toggle(selected.id)} />}
    </>
  )
}
