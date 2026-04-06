import './globals.css';
import { Inter } from 'next/font/google';
const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Mec7 Oficina Mecânica — Barueri',
  description: 'Atendimento rápido, preço justo e resultado com garantia. A Mec7 Oficina Mecânica em Barueri resolve para você hoje mesmo.',
  keywords: 'Mec7 Oficina Mecânica, mecanica, mecanica Barueri, Barueri, melhor mecanica, mecanica profissional',
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Mec7 Oficina Mecânica',
    description: 'Mec7 Oficina Mecânica — mecanica em Barueri. Atendimento rápido, preço justo e resultado com garantia. A Mec7 Oficina Mecânica em Barueri resolve para você hoje mesmo.',
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Mec7 Oficina Mecânica',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={inter.className}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
