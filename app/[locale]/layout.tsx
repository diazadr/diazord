import "../globals.css";
import type { Metadata } from "next";
import { Chakra_Petch, Open_Sans } from "next/font/google";
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { ThemeProvider } from '@/components/ui/ThemeProvider';

const chakra = Chakra_Petch({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700"],
    variable: "--font-chakra",
});

const openSans = Open_Sans({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700"],
    variable: "--font-open-sans",
});

export const metadata: Metadata = {
    title: {
        template: "%s | Diaz Adriansyah",
        default: "Diaz Adriansyah",
    },
    description:
        "Automation Engineering student at Politeknik Manufaktur Bandung. Full Stack Developer, IoT Engineer, and Mobile Developer.",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
    children,
    params
}: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}) {
    // Await params to handle Next 15+ promise params correctly
    const resolvedParams = await params;
    const locale = resolvedParams?.locale;

    // Ensure that the incoming `locale` is valid
    if (!locale || !routing.locales.includes(locale as any)) {
      notFound();
    }
   
    // Enable static rendering
    setRequestLocale(locale);

    const messages = await getMessages();

    return (
        <html lang={locale} className={`${chakra.variable} ${openSans.variable}`} suppressHydrationWarning>
            <body className={`${openSans.className} antialiased`}>
                <NextIntlClientProvider messages={messages} locale={locale}>
                    <ThemeProvider>
                      {children}
                    </ThemeProvider>
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
