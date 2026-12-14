import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { DualCta } from '@/components/dual-cta'
import { AboutHero } from '@/components/about/about-hero'
import { AboutManifesto } from '@/components/about/about-manifesto'
import { AboutPrinciples } from '@/components/about/about-principles'
import { AboutNumbers } from '@/components/about/about-numbers'

export const metadata: Metadata = {
  title: 'Tentang — CODA Global Payments',
  description:
    'CODA adalah infrastruktur pembayaran global yang menghubungkan bisnis digital dengan pelanggan di seluruh dunia melalui metode pembayaran lokal dan settlement T+0 USDT.',
}

export default function TentangPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <AboutHero />
        <AboutManifesto />
        <AboutPrinciples />
        <AboutNumbers />
        <DualCta />
      </main>
      <SiteFooter />
    </>
  )
}
