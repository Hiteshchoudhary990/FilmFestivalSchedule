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

const films = [
  { title: 'When the Pines Go Quiet', country: 'USA', runtime: 108, category: 'Narrative Feature', color: 'rose', director: 'Mara Ellis', synopsis: 'Returning to her hometown after a decade away, a field recordist follows a peculiar silence deep into the woods. A patient, haunting portrait of a place that remembers what its people would rather forget.' },
  { title: 'Sunset on Alameda', country: 'USA', runtime: 92, category: 'Documentary', color: 'amber', director: 'Gabriel Reyes', synopsis: 'On a slow drive down Alameda Street, the people who have made their lives along it tell the story of a Los Angeles seldom seen on screen.' },
  { title: 'Blue Hour', country: 'South Korea', runtime: 104, category: 'Narrative Feature', color: 'rose', director: 'Han Seo-yun', synopsis: 'Two strangers share a late-night ride across Seoul, trading fragments of their lives as the city slips from neon into morning.' },
  { title: 'Signals from Nowhere', country: 'Canada', runtime: 83, category: 'Experimental', color: 'violet', director: 'Camille Laurent', synopsis: 'Field recordings and radio transmissions trace a speculative conversation between a remote observatory and an unknown listener.' },
  { title: 'A Field in Summer', country: 'France', runtime: 96, category: 'Narrative Feature', color: 'rose', director: 'Léa Mercier', synopsis: 'During one long summer in rural France, a young woman discovers that tending a neglected field brings her closer to a family she barely knows.' },
  { title: 'Concrete Dreams', country: 'UK', runtime: 74, category: 'Documentary', color: 'amber', director: 'Elliot James', synopsis: 'An intimate black-and-white study of the people who move through, work in, and make homes inside Britain’s most unlikely buildings.' },
]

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
const screenings = [
  [[0, 0], [1, 1], [2, 0], [3, 2], [4, 1], [5, 2]],
  [[4, 0], [3, 1], [1, 2], [0, 1], [5, 0], [2, 2]],
  [[5, 1], [2, 2], [4, 2], [1, 0], [3, 0], [0, 1]],
].flatMap((day, dayIndex) => day.map(([film, venue], i) => ({ id: `${dayIndex}-${i}`, day: dayIndex, slot: Math.floor(i / 2), film, venue })))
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
  const venue = venues[screening.venue]
  const slot = timeSlots[screening.slot]
  return <dialog ref={modal} aria-labelledby="screening-title" onCancel={close} onClick={(event) => { if (event.target === event.currentTarget) close() }} className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-auto rounded-lg bg-card p-0 text-ink shadow-xl backdrop:bg-[#27171bc0]">
    <div className="relative">
      <Still film={screening.film} className="h-36 sm:h-48" />
      <button autoFocus aria-label="Close screening details" onClick={close} className="absolute top-3 right-3 grid size-11 cursor-pointer place-items-center rounded-full bg-paper text-wine hover:bg-white"><Icon name="close" /></button>
      <div className="space-y-4 px-6 py-6 sm:px-8">
        <div><span className={`rounded-[3px] px-2 py-1 text-xs font-semibold ${badgeColors[film.color]}`}>{film.category}</span><h2 id="screening-title" className="mt-2 font-display text-4xl leading-tight tracking-tight">{film.title}</h2><p className="mt-1 text-sm text-muted">Directed by {film.director} · {film.country} · {film.runtime} min</p></div>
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

export default function App() {
  const [day, setDay] = useState(0)
  const [venue, setVenue] = useState('all')
  const [view, setView] = useState<'program' | 'saved'>('program')
  const [favorites, setFavorites] = useState(readFavorites)
  const [selected, setSelected] = useState<Screening | null>(null)
  const previousFocus = useRef<HTMLElement | null>(null)
  const heading = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    try { sessionStorage.setItem('afterframe-favorites', JSON.stringify(favorites)) } catch { /* The schedule still works without storage. */ }
  }, [favorites])

  const toggle = (id: string) => setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  const changeView = (nextView: 'program' | 'saved') => {
    setVenue('all')
    setView(nextView)
  }
  const visible = screenings.filter((item) => (view === 'program' ? item.day === day : favorites.includes(item.id)) && (venue === 'all' || item.venue === Number(venue)))

  return (
    <>
      <header className="border-b border-line bg-card">
        <div className="mx-auto flex min-h-[72px] max-w-[1440px] flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2 sm:px-8 lg:px-14">
          <button onClick={() => changeView('program')} aria-label="Afterframe Film Festival, open program" className="flex min-h-11 cursor-pointer items-center gap-2.5 text-left text-wine">
            <BrandMark />
            <span><span className="block font-display text-[23px] leading-[.94] font-bold tracking-[-0.045em]">afterframe</span><span className="mt-1 block text-xs leading-none font-bold tracking-[.15em] uppercase">Film Festival</span></span>
          </button>
          <nav aria-label="Festival" className="flex items-center gap-1 sm:gap-4">
            <button aria-current={view === 'program' ? 'page' : undefined} onClick={() => changeView('program')} className={`min-h-11 cursor-pointer px-2.5 text-sm font-semibold hover:text-wine sm:px-4 ${view === 'program' ? 'text-wine underline decoration-[1.5px] underline-offset-8' : 'text-muted'}`}>Program</button>
            <button aria-current={view === 'saved' ? 'page' : undefined} onClick={() => changeView('saved')} className={`flex min-h-11 cursor-pointer items-center gap-1.5 rounded-[4px] border px-2.5 text-sm font-semibold sm:gap-2 sm:px-3.5 ${view === 'saved' ? 'border-wine bg-wine text-white' : 'border-[#d8c2c4] text-wine hover:bg-[#f5e9e8]'}`}>
              <Icon name="heart" size={17} filled={view === 'saved'} /> My Schedule <span className={`grid min-w-5 place-items-center rounded-full px-1 py-0.5 text-xs leading-4 ${view === 'saved' ? 'bg-paper text-wine' : 'bg-[#f1e4e4]'}`}>{favorites.length}</span>
            </button>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-14">
        <section className="relative isolate mt-5 flex min-h-[294px] items-center overflow-hidden rounded-[5px] bg-[#5a202c] text-[#fff2e2] sm:mt-8">
          <HeroArtwork />
          <div className="relative w-full px-6 py-7 sm:px-10 lg:px-12">
            <p className="flex items-center gap-2.5 text-sm font-semibold tracking-[.13em] uppercase"><span className="h-px w-6 shrink-0 bg-[#e2a18f]" /> Independent cinema · 08th edition</p>
            <h1 className="mt-3 font-display text-[clamp(3rem,6vw,5.8rem)] leading-[.86] font-medium tracking-[-.065em]">Festival <em className="block font-normal text-[#efb39e]">Program</em></h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium">
              <span className="flex items-center gap-2"><Icon name="calendar" size={16} />{dateRange}</span>
              <span className="hidden h-1 w-1 rounded-full bg-[#e3a690] sm:block" />
              <span className="flex items-center gap-2"><Icon name="pin" size={16} />Brooklyn, NY</span>
            </div>
          </div>
          <span aria-hidden="true" className="absolute right-10 bottom-5 hidden font-mono text-xs tracking-[.18em] text-[#ffe2ce] lg:block">FIG. 01 / PERSISTENCE OF VISION</span>
        </section>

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
            <button onClick={() => venue !== 'all' ? setVenue('all') : changeView('program')} className="mt-4 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded bg-wine px-4 text-sm font-semibold text-white hover:bg-[#4e1722]">{venue !== 'all' ? 'Show all venues' : 'Browse the program'}<Icon name="arrow" size={16} /></button>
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
                    }} open={() => { previousFocus.current = document.activeElement as HTMLElement; setSelected(item) }} />)}
                  </div>
                </div>
              })}
            </div>
          })}
        </section>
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
