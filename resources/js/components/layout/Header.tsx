import { Link } from '@inertiajs/react';
import { CalendarDays, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const items = [
    ['About', '/#about', 'about'],
    ['Benefits', '/#benefits', 'benefits'],
    ['Features', '/#features', 'features'],
] as const;

export default function Header({
    logo = '/images/branding/apx-logo.webp',
}: {
    active?: string;
    logo?: string;
}) {
    const [open, setOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('about');
    const menuButton = useRef<HTMLButtonElement>(null);
    const firstLink = useRef<HTMLAnchorElement>(null);

    useEffect(() => {
        const sections = items
            .map(([, href]) => document.querySelector(href.slice(1)))
            .filter((section): section is Element => section !== null);
        if (!('IntersectionObserver' in window)) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
                if (visible) setActiveSection(visible.target.id);
            },
            { rootMargin: '-22% 0px -58% 0px', threshold: [0, 0.15, 0.35, 0.6] },
        );
        sections.forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!open) return;
        const prior = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        firstLink.current?.focus();
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setOpen(false);
                menuButton.current?.focus();
            }
        };
        window.addEventListener('keydown', onKey);
        return () => {
            document.body.style.overflow = prior;
            window.removeEventListener('keydown', onKey);
        };
    }, [open]);

    const close = () => {
        setOpen(false);
        menuButton.current?.focus();
    };

    return (
        <header className="site-header">
            <div className="header-inner">
                <Link href="/" className="brand" aria-label="APX Systems Logistics home">
                    <img
                        src={`/${logo.replace(/^\//, '')}`}
                        alt="APX Systems Logistics"
                        width="139"
                        height="61"
                    />
                </Link>
                <nav className="desktop-nav" aria-label="On this page">
                    {items.map(([label, href, key]) => (
                        <a
                            key={key}
                            href={href}
                            className={activeSection === key ? 'nav-link active' : 'nav-link'}
                            aria-current={activeSection === key ? 'location' : undefined}
                        >
                            {label}
                        </a>
                    ))}
                </nav>
                <Link href="/login" className="button button-primary header-book">
                    <CalendarDays size={17} /> Book Now
                </Link>
                <button
                    ref={menuButton}
                    className="menu-toggle"
                    aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
                    aria-expanded={open}
                    aria-controls="mobile-navigation"
                    onClick={() => setOpen(!open)}
                >
                    {open ? <X size={25} /> : <Menu size={25} />}
                </button>
            </div>
            <div
                className={`mobile-nav-backdrop${open ? ' is-open' : ''}`}
                onMouseDown={(event) => {
                    if (event.target === event.currentTarget) close();
                }}
            >
                <nav
                    id="mobile-navigation"
                    className={`mobile-nav${open ? ' is-open' : ''}`}
                    aria-label="On this page"
                    aria-hidden={!open}
                >
                    <div className="mobile-nav-top">
                        <span>On this page</span>
                        <button onClick={close} aria-label="Close navigation menu">
                            <X size={22} />
                        </button>
                    </div>
                    {items.map(([label, href, key], index) => (
                        <a
                            ref={index === 0 ? firstLink : undefined}
                            key={key}
                            href={href}
                            tabIndex={open ? 0 : -1}
                            className={activeSection === key ? 'mobile-nav-link active' : 'mobile-nav-link'}
                            aria-current={activeSection === key ? 'location' : undefined}
                            onClick={() => setOpen(false)}
                        >
                            {label}
                        </a>
                    ))}
                    <Link
                        href="/login"
                        tabIndex={open ? 0 : -1}
                        className="button button-primary mobile-book"
                        onClick={() => setOpen(false)}
                    >
                        <CalendarDays size={18} /> Book Now
                    </Link>
                </nav>
            </div>
        </header>
    );
}
