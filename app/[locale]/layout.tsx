import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { Playfair_Display, Lato } from 'next/font/google';
import Layout from '@/components/Layout';
import { CartProvider } from '@/lib/CartContext';
import CartSidebar from '@/components/CartSidebar';
import FloatingCartButton from '@/components/FloatingCartButton';

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const lato = Lato({
  variable: '--font-lato',
  subsets: ['latin'],
  display: 'swap',
  weight: ['300', '400', '700'],
});

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  
  // Ensure that the incoming `locale` is valid
  if (!routing.locales.includes(locale as 'en' | 'fr' | 'nl')) {
    notFound();
  }

  // Enable static rendering
  setRequestLocale(locale);

  // Providing all messages to the client
  const messages = await getMessages();

  return (
    <html lang={locale} className={`${playfair.variable} ${lato.variable}`} suppressHydrationWarning={true}>
      <body className="antialiased bg-warmwhite text-mediterranean font-body">
        <NextIntlClientProvider messages={messages}>
          <CartProvider>
            <Layout>
              {children}
            </Layout>
            <CartSidebar />
            <FloatingCartButton />
          </CartProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
