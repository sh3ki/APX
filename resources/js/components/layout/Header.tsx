import { Link } from '@inertiajs/react';
import { CalendarDays, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const items = [
    ['Home', '/#home', 'home'],
    ['About', '/#about', 'about'],
    ['Services', '/#services', 'services'],
    ['Benefits', '/#benefits', 'benefits'],
    ['How It Works', '/#how-it-works', 'how-it-works'],
    ['Contact', '/#contact', 'contact'],
] as const;

export default function Header({ active }: { active?: string }) {
    const [open, setOpen] = useState(false);
    const [activeSection, setActiveSection] = useState(active ?? '');
    const menuButton = useRef<HTMLButtonElement>(null);
    const firstLink = useRef<HTMLAnchorElement>(null);
    const scrollTween = useRef<gsap.core.Tween | null>(null);
    const previousScrollBehavior = useRef<string | null>(null);

    const restoreScrollBehavior = () => {
        if (previousScrollBehavior.current === null) return;
        document.documentElement.style.scrollBehavior =
            previousScrollBehavior.current;
        previousScrollBehavior.current = null;
    };

    const cancelSmoothScroll = () => {
        scrollTween.current?.kill();
        scrollTween.current = null;
        restoreScrollBehavior();
    };

    const navigateToSection = (
        event: ReactMouseEvent<HTMLAnchorElement>,
        href: string,
    ) => {
        const destination = new URL(href, window.location.href);
        if (destination.pathname !== window.location.pathname) return;
        const section = document.querySelector<HTMLElement>(destination.hash);
        if (!section) return;

        event.preventDefault();
        setOpen(false);
        cancelSmoothScroll();

        const headerHeight =
            document.querySelector('.site-header')?.getBoundingClientRect()
                .height ?? 72;
        const destinationY = Math.max(
            0,
            section.getBoundingClientRect().top + window.scrollY - headerHeight,
        );
        window.history.pushState(
            null,
            '',
            `${destination.pathname}${destination.hash}`,
        );
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            window.scrollTo({ top: destinationY, behavior: 'auto' });
            return;
        }

        const rootStyle = document.documentElement.style;
        previousScrollBehavior.current = rootStyle.scrollBehavior;
        rootStyle.scrollBehavior = 'auto';
        const scrollPosition = { y: window.scrollY };
        const distance = Math.abs(destinationY - scrollPosition.y);
        scrollTween.current = gsap.to(scrollPosition, {
            y: destinationY,
            duration: gsap.utils.clamp(1.15, 2.25, distance / 1500),
            ease: 'power2.inOut',
            overwrite: true,
            onUpdate: () => window.scrollTo(0, scrollPosition.y),
            onComplete: () => {
                scrollTween.current = null;
                restoreScrollBehavior();
                window.scrollTo(0, destinationY);
            },
        });
    };

    useEffect(() => {
        const interrupt = () => {
            if (!scrollTween.current) return;
            cancelSmoothScroll();
        };
        const interruptOnKey = (event: KeyboardEvent) => {
            if (
                ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(
                    event.key,
                )
            ) {
                interrupt();
            }
        };

        window.addEventListener('wheel', interrupt, { passive: true });
        window.addEventListener('touchstart', interrupt, { passive: true });
        window.addEventListener('keydown', interruptOnKey);
        return () => {
            window.removeEventListener('wheel', interrupt);
            window.removeEventListener('touchstart', interrupt);
            window.removeEventListener('keydown', interruptOnKey);
            cancelSmoothScroll();
        };
    }, []);

    useEffect(() => {
        const sectionOrder = [
            'home',
            'about',
            'services',
            'benefits',
            'how-it-works',
            'contact',
        ];
        const updateActive = () => {
            if (active !== 'home' && !document.getElementById('home')) {
                setActiveSection(active ?? '');
                return;
            }
            const headerOffset =
                document.querySelector('.site-header')?.getBoundingClientRect()
                    .height ?? 72;
            const marker =
                window.scrollY +
                headerOffset +
                (window.innerHeight - headerOffset) * 0.45;
            let detectedActive = 'home';
            sectionOrder.forEach((id) => {
                const section = document.getElementById(id);
                if (
                    section &&
                    section.getBoundingClientRect().top + window.scrollY <=
                        marker
                ) {
                    detectedActive = id;
                }
            });
            if (
                window.scrollY + window.innerHeight >=
                    document.documentElement.scrollHeight - 4 ||
                (document.getElementById('contact')?.getBoundingClientRect()
                    .top ?? Infinity) <
                    window.innerHeight * 0.9
            ) {
                detectedActive = 'contact';
            }
            setActiveSection((current) =>
                current === detectedActive ? current : detectedActive,
            );
        };
        window.addEventListener('scroll', updateActive, { passive: true });
        window.addEventListener('resize', updateActive);
        window.addEventListener('hashchange', updateActive);
        window.addEventListener('popstate', updateActive);
        updateActive();
        return () => {
            window.removeEventListener('scroll', updateActive);
            window.removeEventListener('resize', updateActive);
            window.removeEventListener('hashchange', updateActive);
            window.removeEventListener('popstate', updateActive);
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
                        src="/images/home/APX%20Logistics%20transparent%20logo.png"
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
                            onClick={(event) =>
                                navigateToSection(event, href)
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
                            onClick={(event) => {
                                setOpen(false);
                                navigateToSection(event, href);
                            }}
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
