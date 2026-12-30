import type { ReactNode } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Toaster } from '@/components/ui/sonner';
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
            <Header active={active} />
            <main id="main-content">{children}</main>
            <Footer company={company} />
            <Toaster position="top-right" />
        </>
    );
}
