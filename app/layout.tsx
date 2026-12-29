import '../styles/global.css';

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
        images: ['/favicon.ico'],
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Nick Phillips | Software Engineer',
        description:
            'Software Engineer specialising in Full-Stack Web Development.',
        images: ['/favicon.ico'],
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
                    href="https://fonts.googleapis.com/css?family=Rubik:300,400&display=swap"
                    rel="stylesheet"
                />
            </head>
            <body>{children}</body>
        </html>
    );
}
