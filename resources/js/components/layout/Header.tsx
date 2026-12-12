import { Link } from '@inertiajs/react';
import { CalendarDays, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const items = [
    ['Home', '/#home', 'home'],
    ['About', '/#about', 'about'],
    ['Benefits', '/#benefits', 'benefits'],
    ['Services', '/#services', 'services'],
    ['How It Works', '/#how-it-works', 'how-it-works'],
    ['Features', '/#features', 'features'],
    ['Contact', '/#contact', 'contact'],
] as const;

export default function Header({ active }: { active?: string }) {
    const [open, setOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const menuButton = useRef<HTMLButtonElement>(null);
    const firstLink = useRef<HTMLAnchorElement>(null);

    useEffect(() => {
        const sectionOrder = [
            'home',
            'about',
            'services',
            'how-it-works',
            'benefits',
            'features',
            'contact',
        ];
        const updateActive = () => {
            const headerOffset =
                document.querySelector('.site-header')?.getBoundingClientRect()
                    .height ?? 72;
            const marker = window.scrollY + headerOffset + 84;
            let active = 'home';
            sectionOrder.forEach((id) => {
                const section = document.getElementById(id);
                if (
                    section &&
                    section.getBoundingClientRect().top + window.scrollY <=
                        marker
                ) {
                    active = id;
                }
            });
            if (
                window.scrollY + window.innerHeight >=
                    document.documentElement.scrollHeight - 4 ||
                (document.getElementById('contact')?.getBoundingClientRect()
                    .top ?? Infinity) <
                    window.innerHeight * 0.9
            ) {
                active = 'contact';
            }
            setActiveSection((current) =>
                current === active ? current : active,
            );
        };
        window.addEventListener('scroll', updateActive, { passive: true });
        window.addEventListener('resize', updateActive);
        window.addEventListener('hashchange', updateActive);
        updateActive();
        return () => {
            window.removeEventListener('scroll', updateActive);
            window.removeEventListener('resize', updateActive);
            window.removeEventListener('hashchange', updateActive);
        };
    }, []);

    useEffect(() => {
        if (active !== 'home') return;

        const header = document.querySelector<HTMLElement>(
            '.site-header.landing-header',
        );
        const hero = document.getElementById('home');
        if (!header || !hero) return;

        gsap.registerPlugin(ScrollTrigger);
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            gsap.set(header, {
                top: 0,
                left: 0,
                width: '100%',
                xPercent: 0,
                borderRadius: 0,
            });
            return;
        }

        const context = gsap.context(() => {
            const floatingWidth = () => {
                const sideInset = window.matchMedia('(max-width: 760px)')
                    .matches
                    ? 12
                    : 24;
                return Math.min(1260, window.innerWidth - sideInset * 2);
            };

            gsap.fromTo(
                header,
                {
                    top: window.matchMedia('(max-width: 760px)').matches
                        ? 10
                        : 14,
                    left: () => (window.innerWidth - floatingWidth()) / 2,
                    width: floatingWidth,
                    xPercent: 0,
                    borderRadius: 12,
                    boxShadow: '0 12px 34px rgba(9, 34, 63, 0.16)',
                },
                {
                    top: 0,
                    left: 0,
                    width: () => window.innerWidth,
                    xPercent: 0,
                    borderRadius: 0,
                    boxShadow: '0 5px 18px rgba(9, 34, 63, 0.14)',
                    ease: 'none',
                    scrollTrigger: {
                        trigger: hero,
                        start: 'top top',
                        end: '+=140',
                        scrub: 0.8,
                        invalidateOnRefresh: true,
                    },
                },
            );
        }, header);

        return () => context.revert();
    }, [active]);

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
        <header
            className={`site-header${active === 'home' ? ' landing-header' : ''}`}
        >
            <div className="header-inner">
                <Link
                    href="/"
                    className="brand"
                    aria-label="APX Systems Logistics home"
                >
                    <img
                        src="/images/branding/apx%20logo.png"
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
                            className={
                                activeSection === key
                                    ? 'nav-link active'
                                    : 'nav-link'
                            }
                            aria-current={
                                activeSection === key ? 'location' : undefined
                            }
                        >
                            {label}
                        </a>
                    ))}
                </nav>
                <Link
                    href="/login"
                    className="button button-primary header-book"
                >
                    <CalendarDays size={17} /> Book Now
                </Link>
                <button
                    ref={menuButton}
                    className="menu-toggle"
                    aria-label={
                        open ? 'Close navigation menu' : 'Open navigation menu'
                    }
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
                        <button
                            onClick={close}
                            aria-label="Close navigation menu"
                        >
                            <X size={22} />
                        </button>
                    </div>
                    {items.map(([label, href, key], index) => (
                        <a
                            ref={index === 0 ? firstLink : undefined}
                            key={key}
                            href={href}
                            tabIndex={open ? 0 : -1}
                            className={
                                activeSection === key
                                    ? 'mobile-nav-link active'
                                    : 'mobile-nav-link'
                            }
                            aria-current={
                                activeSection === key ? 'location' : undefined
                            }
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
