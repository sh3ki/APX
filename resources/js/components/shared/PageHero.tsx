import { Link } from '@inertiajs/react';
import { ArrowRight, CalendarDays } from 'lucide-react';
import type { ReactNode } from 'react';
import SectionLabel from '@/components/shared/SectionLabel';

export default function PageHero({
    image,
    label,
    title,
    description,
    primary = 'Book a Service',
    primaryHref = '/login',
    secondary,
    secondaryHref = '/#features',
    children,
    compact = false,
    id,
}: {
    image: string;
    label: string;
    title: ReactNode;
    description: string;
    primary?: string;
    primaryHref?: string;
    secondary?: string;
    secondaryHref?: string;
    children?: ReactNode;
    compact?: boolean;
    id?: string;
}) {
    const primaryAction = primaryHref.startsWith('#') ? (
        <a href={primaryHref} className="button button-primary">
            <CalendarDays size={17} />
            {primary}
        </a>
    ) : (
        <Link href={primaryHref} className="button button-primary">
            <CalendarDays size={17} />
            {primary}
        </Link>
    );
    const secondaryAction = secondaryHref.startsWith('#') ? (
        <a href={secondaryHref} className="button button-outline-light">
            {secondary}
            <ArrowRight size={17} />
        </a>
    ) : (
        <Link href={secondaryHref} className="button button-outline-light">
            {secondary}
            <ArrowRight size={17} />
        </Link>
    );
    return (
        <section
            id={id}
            className={`page-hero${compact ? ' page-hero-compact' : ''}`}
            style={{
                backgroundImage: `linear-gradient(90deg,rgba(9,32,59,.93) 0%,rgba(12,44,78,.80) 38%,rgba(7,33,62,.20) 75%),url("${image}")`,
            }}
        >
            <div className="hero-content container">
                <SectionLabel light>{label}</SectionLabel>
                <h1>{title}</h1>
                <p>{description}</p>
                <div className="hero-actions">
                    {primaryAction}
                    {secondary && secondaryAction}
                </div>
                {children}
            </div>
            <div className="hero-corner" aria-hidden="true" />
        </section>
    );
}
