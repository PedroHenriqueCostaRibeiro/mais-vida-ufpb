import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { ListenButton } from '../../a11y/ListenButton'
import { useSpeech } from '../../a11y/useSpeech'
import { site } from '../../content/site'
import { SITE_SUMMARY } from '../../content/mv/site'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { EASE, ENTRADA } from '../ui/entrada'
import { PixelHeart } from '../ui/PixelHeart'
import { FontControls } from './FontControls'

const IDS = site.menu.links.map((l) => l.href.slice(1))

/** Seção visível no momento, para marcar o link correspondente. */
function useSecaoAtual(): string | null {
  const [atual, setAtual] = useState<string | null>(null)
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const obs = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) if (e.isIntersecting) setAtual(e.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    for (const id of IDS) {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    }
    return () => obs.disconnect()
  }, [])
  return atual
}

export function Nav() {
  const reduz = usePrefersReducedMotion()
  const [encolhido, setEncolhido] = useState(false)
  const [aberto, setAberto] = useState(false)
  const botaoRef = useRef<HTMLButtonElement>(null)
  const atual = useSecaoAtual()
  const resumo = useSpeech() // no Nav (sempre montado): fechar o menu do celular não corta a voz

  useEffect(() => {
    const aoRolar = () => setEncolhido(window.scrollY > 80)
    aoRolar()
    window.addEventListener('scroll', aoRolar, { passive: true })
    return () => window.removeEventListener('scroll', aoRolar)
  }, [])

  useEffect(() => {
    if (!aberto) return
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAberto(false)
        botaoRef.current?.focus()
      }
    }
    const aoRedimensionar = () => {
      // fecha quando o botão ☰ some (telas largas com a fonte nos níveis normais)
      if (botaoRef.current && getComputedStyle(botaoRef.current).display === 'none') setAberto(false)
    }
    window.addEventListener('keydown', aoTeclar)
    window.addEventListener('resize', aoRedimensionar)
    return () => {
      window.removeEventListener('keydown', aoTeclar)
      window.removeEventListener('resize', aoRedimensionar)
    }
  }, [aberto])

  const sobe = (delay: number) =>
    reduz
      ? { initial: false as const }
      : {
          'data-animating': 'true',
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, ease: EASE, delay },
        }

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-[background-color,box-shadow,border-color] duration-300 ${
        encolhido
          ? 'border-black/10 bg-page/85 shadow-[0_8px_30px_-18px_rgba(0,0,0,0.35)] backdrop-blur-md'
          : 'border-black/[0.07] bg-page'
      }`}
    >
      <nav
        aria-label={site.menu.rotuloNav}
        className={`mx-auto flex max-w-[1514px] items-center justify-between gap-2 px-3 transition-[height] duration-300 sm:gap-4 sm:px-6 lg:px-10 ${
          encolhido ? 'h-14' : 'h-[68px]'
        }`}
      >
        <motion.a
          {...sobe(ENTRADA.logo)}
          href="#inicio"
          aria-label={site.menu.inicio}
          className="flex min-h-11 items-center gap-2.5 whitespace-nowrap text-[19px] font-semibold tracking-[-0.02em] text-ink"
        >
          <PixelHeart className="h-[18px] w-[21px] text-coral" />
          {/* em telas muito estreitas só o coração fica visível; o nome continua no aria-label */}
          <span className="max-[359px]:sr-only">{site.nome}</span>
        </motion.a>

        <ul className="hidden items-center gap-1 lg:flex xl:gap-3 fonte-grande:lg:hidden">
          {site.menu.links.map((l, i) => {
            const ativo = atual === l.href.slice(1)
            return (
              <motion.li key={l.href} {...sobe(ENTRADA.links + i * ENTRADA.passoLinks)}>
                <a
                  href={l.href}
                  aria-current={ativo ? 'location' : undefined}
                  className={`inline-flex min-h-11 items-center whitespace-nowrap rounded-full text-[15px] transition-colors hover:text-ink lg:px-1.5 xl:px-3 ${
                    ativo ? 'font-semibold text-ink' : 'text-nav-ink'
                  }`}
                >
                  {l.rotulo}
                </a>
              </motion.li>
            )
          })}
        </ul>

        <motion.div {...sobe(ENTRADA.pilula)} className="flex items-center gap-1 sm:gap-2">
          <FontControls className="hidden lg:flex fonte-grande:lg:hidden" />
          <ListenButton
            text={SITE_SUMMARY}
            label={site.acessibilidade.ouvirResumo}
            rotuloCurto={site.acessibilidade.ouvirCurto}
            speech={resumo}
            className="hidden lg:inline-flex"
          />
          <a
            href={site.menu.cta.href}
            className="hidden min-h-11 items-center whitespace-nowrap rounded-full bg-[#EFEFEF] px-5 text-[15px] font-medium text-ink transition-colors hover:bg-[#E4E4E4] sm:inline-flex lg:hidden xl:inline-flex fonte-grande:lg:inline-flex"
          >
            {site.menu.cta.rotulo}
          </a>
          <button
            ref={botaoRef}
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full text-ink hover:bg-black/[0.06] lg:hidden fonte-grande:lg:inline-flex"
            aria-expanded={aberto}
            aria-controls="menu-movel"
            aria-label={aberto ? site.menu.fechar : site.menu.abrir}
            onClick={() => setAberto((a) => !a)}
          >
            {aberto ? <X aria-hidden="true" className="size-6" /> : <Menu aria-hidden="true" className="size-6" />}
          </button>
        </motion.div>
      </nav>

      <AnimatePresence initial={false}>
        {aberto && (
          <motion.div
            id="menu-movel"
            key="menu-movel"
            initial={reduz ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={reduz ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="absolute inset-x-0 top-full max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-black/[0.07] bg-page shadow-[0_24px_40px_-24px_rgba(0,0,0,0.35)] lg:hidden fonte-grande:lg:block"
          >
            <ul className="mx-auto flex max-w-[1514px] flex-col px-4 py-3 sm:px-6">
              {site.menu.links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setAberto(false)}
                    className="flex min-h-12 items-center border-b border-black/[0.06] text-lg text-ink"
                  >
                    {l.rotulo}
                  </a>
                </li>
              ))}
              <li className="flex flex-wrap items-center justify-between gap-3 pt-4 pb-2">
                <a
                  href={site.menu.cta.href}
                  onClick={() => setAberto(false)}
                  className="inline-flex min-h-11 items-center rounded-full bg-ink px-5 font-medium text-white"
                >
                  {site.menu.cta.rotulo}
                </a>
                <FontControls />
                <ListenButton text={SITE_SUMMARY} label={site.acessibilidade.ouvirResumo} speech={resumo} />
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
