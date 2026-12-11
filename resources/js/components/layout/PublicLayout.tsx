import type { ReactNode } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import type { Company } from '@/types/apx';

export default function PublicLayout({
    active,
    company,
    children,
}: {
    active: string;
    company?: Company;
    children: ReactNode;
}) {
    return (
        <>
            <a className="skip-link" href="#main-content">
                Skip to content
            </a>
            <Header active={active} logo={company?.logo_path || undefined} />
            <main id="main-content">{children}</main>
            <Footer company={company} />
        </>
    );
}
