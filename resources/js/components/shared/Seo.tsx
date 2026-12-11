import { Head, usePage } from '@inertiajs/react';

export default function Seo({
    title,
    description,
}: {
    title: string;
    description: string;
}) {
    const { appUrl, url } = usePage<{ appUrl?: string }>();
    const origin = (appUrl || '').replace(/\/$/, '');
    const canonicalPath = (url || '/').split('?')[0];

    return (
        <Head title={title}>
            <meta name="description" content={description} />
            <meta name="robots" content="index,follow" />
            <meta property="og:type" content="website" />
            <meta property="og:site_name" content="APX Systems Logistics" />
            <meta
                property="og:title"
                content={`${title} | APX Systems Logistics`}
            />
            <meta property="og:description" content={description} />
            <meta
                property="og:image"
                content={`${origin}/images/home/hero-yard.webp`}
            />
            <link
                rel="canonical"
                href={`${origin}${canonicalPath}`}
            />
        </Head>
    );
}
