import '../styles/global.css';

const shareImage = {
    url: '/og-image.png',
    width: 1200,
    height: 630,
    alt: 'Nick Phillips, Software Engineer, n1ck.dev',
};

export const metadata = {
    metadataBase: new URL('https://n1ck.dev'),
    title: 'Nick Phillips | Software Engineer',
    description:
        'Software Engineer specialising in Full-Stack Web Development.',
    openGraph: {
        title: 'Nick Phillips | Software Engineer',
        description:
            'Software Engineer specialising in Full-Stack Web Development.',
        url: 'https://n1ck.dev/',
        images: [shareImage],
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Nick Phillips | Software Engineer',
        description:
            'Software Engineer specialising in Full-Stack Web Development.',
        images: [shareImage],
    },
    icons: {
        icon: [
            { url: '/favicon.ico', sizes: '16x16 32x32 48x48 256x256' },
            { url: '/icon.svg', type: 'image/svg+xml' },
        ],
        apple: '/apple-touch-icon.png',
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <head>
                <meta charSet="utf-8" />
                <meta
                    name="viewport"
                    content="width=device-width, initial-scale=1, shrink-to-fit=no"
                />
                <link
                    href="https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;700&display=swap"
                    rel="stylesheet"
                />
            </head>
            <body>{children}</body>
        </html>
    );
}
