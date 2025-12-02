import type { Metadata } from 'next';
import { ApolloProviderWrapper } from '@/lib/apollo-provider';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'Satish Sharma | Full Stack Developer & GraphQL Specialist',
  description: 'Portfolio of Satish Sharma - Expert in React, Next.js, GraphQL, and Node.js. Building scalable web applications with modern technologies.',
  keywords: ['Satish Sharma', 'Full Stack Developer', 'React', 'Next.js', 'GraphQL', 'Node.js', 'TypeScript', 'Portfolio'],
  authors: [{ name: 'Satish Sharma' }],
  openGraph: {
    title: 'Satish Sharma | Full Stack Developer',
    description: 'Portfolio showcasing expertise in React, Next.js, GraphQL, and modern web technologies.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Satish Sharma | Full Stack Developer',
    description: 'Portfolio showcasing expertise in React, Next.js, GraphQL, and modern web technologies.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-dark-950 text-dark-50 antialiased">
        <ApolloProviderWrapper>
          <div className="relative flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ApolloProviderWrapper>
      </body>
    </html>
  );
}

