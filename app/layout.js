// import { Geist, Geist_Mono } from "next/font/google";
import Header from './components/Header';
import Footer from './components/Footer';
import './globals.css';

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

export const metadata = {
  title: {
    template: '%s | My App',
    default: 'My Demo App',
  },

  description: 'This is my app description',
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'My App',
    description: 'This is my app description',
    url: 'https://myapp.com',
    siteName: 'My App',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'My App OG Image',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'My App',
    description: 'This is my app description',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`antialiased`}>
        <div className="layout-container">
          <header className="header"> <Header /></header>
          <div className="content-area">
            <aside className="sidebar">Sidebar</aside>
            <main className="main-content"> {children}</main>
          </div>
          <footer className="footer"> <Footer /></footer>
        </div>
      </body>
    </html>
  );
}
