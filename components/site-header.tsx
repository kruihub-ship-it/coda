import Image from 'next/image'
import Link from 'next/link'

const NAV = [
  { href: '/#keunggulan', label: 'Keunggulan' },
  { href: '/#angka', label: 'Skala' },
  { href: '/#jangkauan', label: 'Jangkauan' },
  { href: '/market', label: 'Market' },
  { href: '/harga', label: 'Harga' },
  { href: '/tentang', label: 'Tentang' },
  { href: '/partner', label: 'Partner' },
  { href: '/#mulai', label: 'Mulai' },
]

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-background/75 backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex h-12 max-w-5xl items-center justify-between px-6">
        <Link href="/" aria-label="CODA — beranda" className="flex items-center opacity-90 transition-opacity hover:opacity-100">
          <Image
            src="/images/coda-logo.png"
            alt="CODA"
            width={640}
            height={130}
            priority
            className="h-4 w-auto"
          />
        </Link>
        <nav aria-label="Navigasi utama" className="hidden items-center gap-10 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs text-foreground/80 transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <a
          href="https://codanet.co"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-foreground px-3.5 py-1 text-xs font-medium text-background transition-opacity hover:opacity-85"
        >
          Portal Merchant
          <span className="sr-only"> (membuka tab baru)</span>
        </a>
      </div>
      <div className="h-px w-full bg-border" aria-hidden="true" />
    </header>
  )
}
