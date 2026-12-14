import Image from 'next/image'

const LINKS = [
  {
    heading: 'Perusahaan',
    items: [
      { label: 'Keunggulan', href: '/#keunggulan' },
      { label: 'Jangkauan Global', href: '/#jangkauan' },
      { label: 'Market', href: '/market' },
  { label: 'Tentang', href: '/tentang' },
      { label: 'Harga', href: '/harga' },
      { label: 'Kemitraan', href: '/#mulai' },
    ],
  },
  {
    heading: 'Merchant',
    items: [
      { label: 'Portal Merchant', href: 'https://codanet.co', external: true },
      { label: 'Integrasi Indonesia', href: '/#mulai' },
      { label: 'Ekspansi Internasional', href: '/#mulai' },
    ],
  },
]

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-graphite/50">
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-14 text-xs text-silver">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="flex max-w-xs flex-col gap-4">
            <Image src="/images/coda-logo.png" alt="CODA" width={640} height={130} className="h-4 w-auto self-start" />
            <p className="leading-relaxed">
              Infrastruktur pembayaran B2B untuk hiburan digital dan e-commerce lintas negara.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-12">
            {LINKS.map((group) => (
              <div key={group.heading} className="flex flex-col gap-3">
                <h2 className="font-semibold text-foreground">{group.heading}</h2>
                <ul className="flex flex-col gap-2">
                  {group.items.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="transition-colors hover:text-foreground hover:underline"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col justify-between gap-2 border-t border-border pt-5 md:flex-row">
          <p>{`Hak Cipta © ${year} CODA. Seluruh hak dilindungi.`}</p>
          <p>Indonesia</p>
        </div>
      </div>
    </footer>
  )
}
