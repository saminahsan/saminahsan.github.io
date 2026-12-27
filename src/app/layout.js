import './globals.css';
import { Providers } from './providers';

export const metadata = {
  title: 'Samin Ahsan - Researcher & Software Engineer',
  description:
    'Portfolio of Samin Ahsan, HCI-SE researcher and Java software engineer.',
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.ico',
    apple: '/logo192.png',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#000000',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body className="min-h-screen scroll-smooth bg-background font-sans text-foreground antialiased selection:bg-accent/25">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
