import { useState } from 'react'

const email = 'gestao@hyntecnologia.com.br'

const pillars = ['Estrutura', 'Conexão', 'Tecnologia']
const links = [
  { label: 'A HYN', href: '#sobre' },
  { label: 'O que fazemos', href: '#servicos' },
  { label: 'Valores', href: '#valores' },
  { label: 'Contato', href: '#contato' },
] as const
const services = [
  { name: 'Software sob medida', description: 'Criamos sistemas web e mobile que se encaixam na rotina do seu negócio.', icon: 'technology' },
  { name: 'Gestão e tecnologia', description: 'Organizamos processos e conectamos dados para facilitar as decisões do dia a dia.', icon: 'structure' },
  { name: 'Identidade digital', description: 'Criamos uma presença digital coerente e reconhecível, do logotipo ao site.', icon: 'connection' },
] as const
const values = ['Direto', 'Forte', 'Honesto', 'Simples']

const primaryButton = 'inline-flex min-h-12 items-center justify-center gap-3 border-2 border-white bg-brand px-4 py-2.5 text-sm font-extrabold text-white shadow-[5px_5px_0_white] transition-[transform,box-shadow] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[3px_3px_0_white] sm:px-5'
const mono = 'font-mono text-sm font-semibold tracking-[0.095em]'
const sectionTitle = 'font-display text-[clamp(2.15rem,5.1vw,4.65rem)] leading-[1.03] uppercase'

function SectionTag({ children, inverse = false }: { children: string; inverse?: boolean }) {
  return <p className={`${mono} flex items-center gap-3`}><span aria-hidden="true" className={`size-2 shrink-0 ${inverse ? 'bg-white' : 'bg-brand'}`} />{children}</p>
}

function Logo({ className, dot = 'var(--color-brand)' }: { className?: string; dot?: string }) {
  return (
    <svg viewBox="0 0 138 112" fill="currentColor" className={className} aria-hidden="true">
      <path d="M0 0h21v70h2V0h21v112H23V89h-2v23H0ZM46 0h21v70h2V0h21v88c0 14-10 24-24 24H46V92h22v-2H46ZM92 0h46v112h-22V20h-2v92H92Z" />
      <g fill={dot}>
        <circle cx="22" cy="70" r="3.6" />
        <circle cx="68" cy="91" r="3.6" />
        <circle cx="115" cy="20" r="3.6" />
      </g>
    </svg>
  )
}

function Arrow({ direction = 'diagonal' }: { direction?: 'diagonal' | 'down' | 'up' }) {
  const path = { diagonal: 'M5 15 15 5M6 5h9v9', down: 'M10 4v12m-5-5 5 5 5-5', up: 'M10 16V4m-5 5 5-5 5 5' }
  return <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.65"><path d={path[direction]} /></svg>
}

function CircuitArtwork() {
  const traces = [
    'M0 149h104l52 52h82', 'M0 168h92l52 52h72', 'M0 203h78l51 51h87',
    'M0 311h88l65-65h54', 'M0 335h112l63-63h43', 'M0 369h135l78-78h25',
    'M83 0v62l87 87h72', 'M110 0v48l86 86h55', 'M299 0v68l30 30v60',
    'M324 0v54l30 30v74', 'M463 0v65l-79 79v25', 'M487 0v78l-84 84v30',
    'M640 127H535l-75 75h-62', 'M640 151H548l-75 75h-75', 'M640 189h-72l-61 61h-94',
    'M640 345h-97l-74-74h-69', 'M640 366H530l-72-72h-49', 'M640 407H509l-87-87h-29',
    'M108 520v-58l123-123v-17', 'M132 520v-43l113-113v-45', 'M274 520v-97l30-30v-48',
    'M300 520v-84l30-30v-45', 'M488 520v-63l-91-91v-20', 'M516 520v-73l-103-103',
  ]
  return (
    <div className="relative isolate flex min-h-[310px] items-center justify-center overflow-hidden border-t-2 border-white/40 bg-ink text-white sm:min-h-[400px] lg:border-t-0 lg:border-l-2">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#252525_1px,transparent_1px),linear-gradient(to_bottom,#252525_1px,transparent_1px)] bg-[size:24px_24px]" />
      <svg aria-hidden="true" viewBox="0 0 640 520" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
        <g fill="none" stroke="#53565f" strokeWidth="1.25">{traces.map(d => <path key={d} d={d} />)}</g>
        <g fill="none" stroke="#246dff" strokeWidth="1.6">
          <path d="M0 168h92l52 52h72M0 335h112l63-63h43M299 0v68l30 30v60M640 151H548l-75 75h-75M640 366H530l-72-72h-49M274 520v-97l30-30v-48" />
        </g>
        <g fill="#0c0c0e" stroke="#6e737f" strokeWidth="1.4">
          {[[83, 62], [78, 203], [135, 369], [463, 65], [568, 189], [509, 407], [132, 477], [300, 436], [488, 457]].map(([x,y]) => <circle key={x} cx={x} cy={y} r="4" />)}
        </g>
        <g fill="#4080ff">{[[92,168],[112,335],[299,68],[548,151],[530,366],[274,423]].map(([x,y]) => <circle key={x} cx={x} cy={y} r="4" />)}</g>
      </svg>
      <div className={`absolute top-4 left-4 flex items-center gap-2 bg-ink px-1.5 py-1 sm:top-6 sm:left-6 ${mono}`}><span className="size-2 bg-[#4788ff]" /> HYN / SISTEMAS</div>
      <div className="relative grid aspect-[1.23] w-[49%] min-w-39 max-w-[300px] place-items-center border-2 border-[#749eff] bg-brand shadow-[9px_9px_0_#0c0c0e,9px_9px_0_1px_#749eff]">
        <span className="absolute top-2.5 left-2.5 size-2 border-t border-l border-white" />
        <span className="absolute right-2.5 bottom-2.5 size-2 border-r border-b border-white" />
        <Logo className="w-[66%] text-white" dot="var(--color-ink)" />
      </div>
    </div>
  )
}

function PillarIcon({ name }: { name: (typeof services)[number]['icon'] }) {
  const paths = {
    structure: 'm4 10 12-6 12 6-12 6-12-6Zm0 6 12 6 12-6M4 22l12 6 12-6',
    connection: 'M7 9l9 15L25 9M10 9h12M10 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm18 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM19 25a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
    technology: 'M9 6h14l3 3v14l-3 3H9l-3-3V9l3-3Zm3 6h8v8h-8zM12 2v4m8-4v4M12 26v4m8-4v4M2 12h4m-4 8h4m20-8h4m-4 8h4',
  }
  return <svg aria-hidden="true" viewBox="0 0 32 32" className="size-8" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"><path d={paths[name]} /></svg>
}

export default function App() {
  const [copyStatus, setCopyStatus] = useState('')

  async function copyEmail() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email)
      } else {
        throw new Error('clipboard unavailable')
      }
      setCopyStatus('E-mail copiado.')
    } catch {
      const field = document.createElement('textarea')
      field.value = email
      field.setAttribute('readonly', '')
      field.style.position = 'fixed'
      field.style.left = '-9999px'
      document.body.appendChild(field)
      field.select()
      const copied = document.execCommand('copy')
      document.body.removeChild(field)
      if (copied) {
        setCopyStatus('E-mail copiado.')
        return
      }
      const address = document.getElementById('email-contato')
      if (address) {
        const range = document.createRange()
        range.selectNodeContents(address)
        const selection = window.getSelection()
        selection?.removeAllRanges()
        selection?.addRange(range)
      }
      setCopyStatus('Não foi possível copiar. O endereço ficou selecionado para você copiar.')
    }
  }

  return (
    <div id="inicio">
      <a href="#principal" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-30 focus:bg-paper focus:p-3">Ir para o conteúdo</a>
      <header className="sticky top-0 z-20 border-b-4 border-ink bg-paper">
        <div className="mx-auto flex min-h-[76px] max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <a href="#inicio" aria-label="HYN Tecnologia — início" className="flex min-h-11 items-center gap-3">
            <Logo className="w-[44px]" />
            <span className="border-l border-ink pl-3 font-mono text-sm font-bold tracking-[0.08em] uppercase max-[350px]:hidden">Tecnologia</span>
          </a>
          <nav aria-label="Navegação principal" className="hidden items-center gap-8 md:flex">
            {links.slice(0, -1).map(({ label, href }) => (
              <a href={href} key={href} className="inline-flex min-h-11 items-center text-sm font-bold hover:text-brand hover:underline underline-offset-4">{label}</a>
            ))}
          </nav>
          <a href="#contato" className="hidden min-h-11 shrink-0 items-center gap-2 border-2 border-ink bg-paper px-4 text-sm font-extrabold shadow-[4px_4px_0_var(--color-ink)] transition-colors hover:bg-ink hover:text-white md:inline-flex">Contato <Arrow /></a>
          <details className="group md:hidden" onKeyDown={event => {
            if (event.key === 'Escape' && event.currentTarget.open) {
              event.currentTarget.open = false
              event.currentTarget.querySelector('summary')?.focus()
            }
          }}>
            <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 border-2 border-ink bg-paper px-3 text-sm font-extrabold shadow-[3px_3px_0_var(--color-ink)] [&::-webkit-details-marker]:hidden">
              Menu <span aria-hidden="true" className="group-open:rotate-180"><Arrow direction="down" /></span>
            </summary>
            <nav aria-label="Navegação principal" className="absolute inset-x-0 top-full border-y-4 border-ink bg-paper px-5 shadow-[0_5px_0_var(--color-ink)]">
              {links.map(({ label, href }) => (
                <a href={href} key={href} className="flex min-h-12 items-center border-b border-ink font-bold last:border-0 hover:text-brand" onClick={event => {
                  const menu = event.currentTarget.closest('details')
                  if (menu) menu.open = false
                  document.getElementById(href.slice(1))?.focus({ preventScroll: true })
                }}>{label}</a>
              ))}
            </nav>
          </details>
        </div>
      </header>

      <main id="principal" className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <section aria-labelledby="hero-title" className="mt-6 sm:mt-9 lg:mt-11">
          <div className="grid border-4 border-ink bg-ink text-white lg:min-h-[520px] lg:grid-cols-[1.02fr_1fr]">
            <div className="min-w-0 flex flex-col justify-center p-4 py-8 sm:p-10 xl:p-12">
              <div className={`mb-6 flex w-fit items-center gap-2 border border-white px-2.5 py-1.5 sm:mb-8 ${mono}`}><span className="size-2 shrink-0 bg-[#4788ff]" /> HYN TECNOLOGIA</div>
              <h1 id="hero-title" className="font-display text-[clamp(2rem,8.8vw,5.6rem)] leading-[1.04] uppercase lg:text-[clamp(3.25rem,5.6vw,5.6rem)]">
                Tecnologia<br /><span className="mt-1 inline-block bg-brand px-1.5 pb-1 sm:px-2.5">que conecta.</span>
              </h1>
              <p className="mt-6 max-w-[28rem] text-base leading-relaxed sm:text-lg">Conectamos dados, sistemas e pessoas para transformar desafios em soluções digitais.</p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 sm:mt-8">
                <a href="#contato" className={primaryButton}>Fale com a HYN <Arrow /></a>
                <a href="#servicos" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-extrabold underline decoration-1 underline-offset-4 hover:text-[#9bbdff]">O que fazemos <Arrow direction="down" /></a>
              </div>
            </div>
            <CircuitArtwork />
          </div>
          <ul aria-label="Pilares da HYN" className="grid grid-cols-3 divide-x-2 divide-ink border-x-4 border-b-4 border-ink bg-brand text-white">
            {pillars.map(name => (
              <li key={name} className="flex min-h-[58px] items-center justify-center gap-1 px-1 py-2.5 text-center font-mono text-[0.68rem] font-bold uppercase min-[360px]:gap-1.5 min-[360px]:px-1.5 min-[360px]:text-sm sm:gap-3 sm:px-3 sm:text-base sm:tracking-[0.13em]">
                <span aria-hidden="true" className="hidden size-1.5 shrink-0 bg-white min-[360px]:inline-block sm:size-2" /> {name}
              </li>
            ))}
          </ul>
        </section>

        <section id="sobre" tabIndex={-1} aria-labelledby="about-title" className="mt-16 scroll-mt-24 border-t-4 border-ink pt-5 sm:mt-20 lg:mt-24">
          <SectionTag>SOBRE A HYN</SectionTag>
          <div className="mt-6 grid gap-5 pb-12 sm:pb-16 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,1fr)] lg:items-end lg:gap-12">
            <h2 id="about-title" className="min-w-0 font-sans text-[clamp(1.75rem,4.25vw,4.25rem)] leading-[1.25] font-extrabold tracking-tight">
              <span className="block text-pretty">Tudo começa com</span>{' '}
              <span className="mt-[0.2em] block text-pretty text-brand">uma conexão.</span>
            </h2>
            <p className="max-w-[32rem] text-base leading-relaxed sm:text-lg">A HYN nasceu do encontro entre tecnologia, arquitetura de dados e conexão. Os três pontos da nossa marca representam as letras HYN e os três sócios. Como num circuito, juntos eles formam uma estrutura maior.</p>
          </div>
        </section>

        <section id="servicos" tabIndex={-1} aria-labelledby="services-title" className="scroll-mt-24 border-t-4 border-ink pt-5">
          <SectionTag>SERVIÇOS</SectionTag>
          <h2 id="services-title" className={`mt-5 ${sectionTitle}`}>O que fazemos.</h2>
          <div className="mt-7 grid gap-5 sm:mt-9 md:grid-cols-3">
            {services.map(({ name, description, icon }) => (
              <article key={name} className="border-4 border-ink bg-white p-5 shadow-[5px_5px_0_var(--color-ink)] sm:p-7">
                <span className="mb-6 grid size-14 place-items-center border-2 border-ink bg-brand text-white"><PillarIcon name={icon} /></span>
                <h3 className="text-[clamp(1.45rem,2.3vw,1.875rem)] font-extrabold tracking-tight">{name}</h3>
                <p className="mt-2 text-base leading-relaxed">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="valores" tabIndex={-1} aria-labelledby="values-title" className="mt-16 scroll-mt-24 border-y-4 border-ink py-8 sm:mt-20 sm:py-10">
          <SectionTag>VALORES</SectionTag>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-6">
            <h2 id="values-title" className={sectionTitle}>Como pensamos.</h2>
            <ul className="flex flex-wrap gap-3 sm:gap-4">
              {values.map((value, index) => <li key={value} className={`border-2 border-ink px-3 py-2 font-display text-lg uppercase shadow-[3px_3px_0_var(--color-ink)] sm:px-4 sm:text-xl ${index % 2 ? 'bg-brand text-white' : 'bg-white text-ink'}`}>{value}</li>)}
            </ul>
          </div>
        </section>

        <section id="contato" tabIndex={-1} aria-labelledby="contact-title" className="mt-16 grid scroll-mt-24 border-4 border-ink bg-ink text-white sm:mt-20 md:grid-cols-[1fr_0.38fr]">
          <div className="p-5 py-8 sm:p-10 lg:p-12">
            <SectionTag inverse>CONTATO</SectionTag>
            <h2 id="contact-title" className={`mt-6 ${sectionTitle}`}>Vamos conversar?</h2>
            <p className="mt-4 max-w-[35rem] text-base leading-relaxed sm:text-lg">Conte o que você precisa conectar: dados, sistemas ou uma ideia que ainda está no papel.</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a className="inline-flex min-h-12 max-w-full items-center gap-2 border-2 border-white bg-brand px-2.5 py-2 text-sm font-bold transition-colors hover:bg-white hover:text-ink sm:gap-4 sm:px-4 sm:text-base" href={`mailto:${email}`}><span id="email-contato" className="[overflow-wrap:anywhere]">{email}</span><Arrow /></a>
              <button type="button" onClick={copyEmail} className="min-h-12 cursor-pointer border-2 border-white px-3 text-sm font-extrabold transition-colors hover:bg-white hover:text-ink sm:px-4">Copiar e-mail</button>
            </div>
            <p role="status" className={copyStatus ? 'mt-3 text-sm font-bold' : 'sr-only'}>{copyStatus}</p>
          </div>
          <div className="relative hidden place-items-center overflow-hidden border-l-2 border-paper bg-brand p-8 md:grid">
            <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_right,#3880ff_1px,transparent_1px),linear-gradient(to_bottom,#3880ff_1px,transparent_1px)] bg-[size:24px_24px]" />
            <Logo className="relative w-full max-w-40 text-white" dot="var(--color-ink)" />
          </div>
        </section>
      </main>

      <footer className="mt-12 border-t-2 border-ink sm:mt-16">
        <div className="mx-auto flex min-h-[78px] max-w-[1440px] flex-wrap items-center justify-between gap-x-5 px-5 py-3 sm:px-8 lg:px-12">
          <p className="text-sm font-bold">© {new Date().getFullYear()} HYN Tecnologia</p>
          <a href="#inicio" className="inline-flex min-h-11 items-center gap-2 text-sm font-extrabold hover:text-brand hover:underline underline-offset-4">Voltar ao topo <Arrow direction="up" /></a>
        </div>
      </footer>
    </div>
  )
}
