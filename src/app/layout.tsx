import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Toaster } from "@/components/ui/toaster"
import { Toaster as Sonner } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Providers } from './providers'
import StructuredData from './components/StructuredData'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  fallback: ['system-ui', 'arial']
})

export const metadata: Metadata = {
  title: 'Cross Ambiental - Desentupimento em Barretos e Região | Controle de Pragas 24h',
  description: 'Serviços de desentupimento, controle de pragas, dedetização, limpeza e higienização em Barretos e região (150km). Atendimento 24 horas. Cross Ambiental - Sua saúde segura conosco.',
  authors: [{ name: 'Cross Ambiental' }],
  keywords: [
    'desentupimento Barretos',
    'controle de pragas Barretos',
    'dedetização Barretos',
    'limpeza Barretos',
    'higienização Barretos',
    'desentupidora Barretos',
    'dedetizadora Barretos',
    'limpeza de fossa Barretos',
    'controle de insetos Barretos',
    'desratização Barretos',
    'limpeza de caixa d\'água Barretos',
    'serviços ambientais Barretos',
    'atendimento 24 horas Barretos',
    'Cross Ambiental Barretos',
    'desentupimento 24h Barretos',
    'dedetização residencial Barretos',
    'dedetização comercial Barretos',
    'limpeza industrial Barretos',
    'higienização de ambientes Barretos',
    'controle de baratas Barretos',
    'controle de ratos Barretos',
    'controle de cupins Barretos',
    'limpeza de esgoto Barretos',
    'desentupimento de pia Barretos',
    'desentupimento de vaso sanitário Barretos',
    'desentupimento de ralo Barretos',
    'limpeza de caixa de gordura Barretos',
    'desentupimento Ribeirão Preto',
    'dedetização Ribeirão Preto',
    'controle de pragas Ribeirão Preto',
    'desentupimento Franca',
    'dedetização Franca',
    'controle de pragas Franca',
    'desentupimento São José do Rio Preto',
    'dedetização São José do Rio Preto',
    'controle de pragas São José do Rio Preto',
    'desentupimento Jaboticabal',
    'dedetização Jaboticabal',
    'controle de pragas Jaboticabal',
    'desentupimento Colina',
    'dedetização Colina',
    'controle de pragas Colina',
    'desentupimento Monte Azul Paulista',
    'dedetização Monte Azul Paulista',
    'controle de pragas Monte Azul Paulista',
    'desentupimento Olímpia',
    'dedetização Olímpia',
    'controle de pragas Olímpia',
    'desentupimento Bebedouro',
    'dedetização Bebedouro',
    'controle de pragas Bebedouro',
    'desentupimento SP',
    'dedetização SP',
    'controle de pragas SP',
    'desentupimento região de Barretos',
    'dedetização região de Barretos',
    'controle de pragas região de Barretos'
  ].join(', '),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/favicon.ico',
  },
  openGraph: {
    title: 'Cross Ambiental - Desentupimento em Barretos e Região | Controle de Pragas 24h',
    description: 'Serviços de desentupimento, controle de pragas, dedetização, limpeza e higienização em Barretos e região (150km). Atendimento 24 horas. Cross Ambiental - Sua saúde segura conosco.',
    type: 'website',
    siteName: 'Cross Ambiental',
    locale: 'pt_BR',
    url: 'https://crossambiental.com.br',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cross Ambiental - Desentupimento em Barretos e Região | Controle de Pragas 24h',
    description: 'Serviços de desentupimento, controle de pragas, dedetização, limpeza e higienização em Barretos e região (150km). Atendimento 24 horas.',
    site: '@crossambiental',
  },
  alternates: {
    canonical: 'https://crossambiental.com.br',
  },
  verification: {
    google: 'google-site-verification=Kz3V_GVdQNr2nco3C57mFzoUC0apMfflBRboUEtVdvY',
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <head>
        <StructuredData />
      </head>
      <body className={inter.className}>
        <Providers>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            {children}
          </TooltipProvider>
        </Providers>
      </body>
    </html>
  )
}
