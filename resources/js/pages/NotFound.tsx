import { Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import PublicLayout from '@/components/layout/PublicLayout';
import SectionLabel from '@/components/shared/SectionLabel';
import type { Company } from '@/types/apx';

export default function NotFound({ company = {} }: { company?: Company }) {
    return (
        <PublicLayout active="" company={company}>
            <section className="not-found">
                <div className="container">
                    <SectionLabel>404 / PAGE NOT FOUND</SectionLabel>
                    <h1>
                        That page has moved
                        <br />
                        out of the yard.
                    </h1>
                    <p>
                        The address may be incorrect, or the page may no longer
                        be available.
                    </p>
                    <div className="hero-actions">
                        <Link href="/" className="button button-primary">
                            <ArrowLeft size={17} />
                            Back to Home
                        </Link>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
