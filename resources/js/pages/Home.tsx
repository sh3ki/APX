import { Link, router } from '@inertiajs/react';
import { toast } from 'sonner';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
    ArrowDown,
    ArrowRight,
    ArrowUp,
    CalendarDays,
    Check,
    CheckCircle2,
    CircleChevronsDown,
    Clock3,
    CreditCard,
    ChevronDown,
    FileCheck2,
    Layers3,
    Truck,
    Container,
    Warehouse,
    Workflow,
    Mail,
    LoaderCircle,
    MapPin,
    Phone,
    PhoneCall,
    Smartphone,
    Send,
} from 'lucide-react';
import PublicLayout from '@/components/layout/PublicLayout';
import SectionLabel from '@/components/shared/SectionLabel';
import Seo from '@/components/shared/Seo';
import type { Company } from '@/types/apx';

// Keep the home page photography in one place so supplied CARGOSPACE assets can be
// swapped in without changing the section components.
const landingAssets = {
    hero: '/images/home/ChatGPT%20Image%20Dec%2012,%202026,%2010_34_54%20AM.png',
    about: '/images/home/about-yard-sunset.png',
    aboutDetail: '/images/home/about-yard-operations.png',
    returns: '/images/home/ChatGPT%20Image%20Dec%2012,%202026,%2010_35_51%20AM.png',
    withdrawals: '/images/home/ChatGPT%20Image%20Dec%2012,%202026,%2010_34_54%20AM.png',
    safekeeping: '/images/home/ChatGPT%20Image%20Dec%2012,%202026,%2010_34_49%20AM.png',
    worker: '/images/home/68aeef93-b868-4bab-b242-c9405a6982da.png',
    platform: '/images/home/booking-ui.png',
    operations: '/images/home/ChatGPT%20Image%20Dec%2012,%202026,%2010_34_22%20AM.png',
};

function handleLandingSectionLink(
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: string,
) {
    const section = document.getElementById(sectionId);
    if (!section) return;

    event.preventDefault();
    const headerHeight =
        document.querySelector('.site-header')?.getBoundingClientRect().height ?? 72;
    const destinationY = Math.max(
        0,
        section.getBoundingClientRect().top + window.scrollY - headerHeight,
    );
    window.history.pushState(
        null,
        '',
        `${window.location.pathname}#${sectionId}`,
    );

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        window.scrollTo({ top: destinationY, behavior: 'auto' });
        return;
    }

    const rootStyle = document.documentElement.style;
    const previousScrollBehavior = rootStyle.scrollBehavior;
    rootStyle.scrollBehavior = 'auto';
    const scrollPosition = { y: window.scrollY };
    const distance = Math.abs(destinationY - scrollPosition.y);
    gsap.to(scrollPosition, {
        y: destinationY,
        duration: gsap.utils.clamp(1.15, 2.25, distance / 1500),
        ease: 'power2.inOut',
        overwrite: true,
        onUpdate: () => window.scrollTo(0, scrollPosition.y),
        onComplete: () => {
            rootStyle.scrollBehavior = previousScrollBehavior;
            window.scrollTo(0, destinationY);
        },
    });
}

const inquiryOptions = [
    ['booking', 'Booking and scheduling'],
    ['payments', 'Payments'],
    ['yard-operations', 'Yard operations'],
    ['partnership', 'Partnership'],
    ['other', 'Other'],
] as const;

function InquiryTypeSelect({ name }: { name: string }) {
    const [open, setOpen] = useState(false);
    const [value, setValue] = useState('');
    const wrapperRef = useRef<HTMLDivElement>(null);
    const selected = inquiryOptions.find(([option]) => option === value)?.[1];

    useEffect(() => {
        const handlePointerDown = (event: PointerEvent) => {
            if (!wrapperRef.current?.contains(event.target as Node)) {
                setOpen(false);
            }
        };
        document.addEventListener('pointerdown', handlePointerDown);
        return () => document.removeEventListener('pointerdown', handlePointerDown);
    }, []);

    return (
        <div className={`apx-select${open ? ' is-open' : ''}`} ref={wrapperRef}>
            <button
                type="button"
                className="apx-select-trigger"
                aria-haspopup="listbox"
                aria-expanded={open}
                onClick={() => setOpen((current) => !current)}
            >
                <span className={!selected ? 'is-placeholder' : ''}>
                    {selected || 'Select an inquiry type'}
                </span>
                <ChevronDown size={18} aria-hidden="true" />
            </button>
            {open && (
                <div className="apx-select-menu" role="listbox">
                    {inquiryOptions.map(([option, label]) => (
                        <button
                            type="button"
                            role="option"
                            aria-selected={value === option}
                            className={value === option ? 'is-selected' : ''}
                            key={option}
                            onClick={() => {
                                setValue(option);
                                setOpen(false);
                            }}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            )}
            <input type="hidden" name={name} value={value} required />
        </div>
    );
}

function MobilePhoneInput() {
    const [value, setValue] = useState('09');

    const formatPhone = (input: string) => {
        let digits = input.replace(/\D/g, '');
        if (!digits.startsWith('09')) {
            digits = `09${digits.replace(/^0+/, '')}`;
        }
        digits = digits.slice(0, 11);
        return digits.replace(
            /^(\d{4})(\d{0,3})(\d{0,4}).*$/,
            (_, first, middle, last) =>
                [first, middle, last].filter(Boolean).join(' '),
        );
    };

    return (
        <div className="apx-phone-input-wrap">
            <input
                type="text"
                name="phone"
                value={value}
                required
                inputMode="numeric"
                autoComplete="tel"
                maxLength={14}
                placeholder="12 345 6789"
                onChange={(event) => setValue(formatPhone(event.target.value))}
                onKeyDown={(event) => {
                    if (
                        !/[0-9]/.test(event.key) &&
                        !['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(event.key)
                    ) {
                        event.preventDefault();
                    }
                }}
            />
            {value === '09' && (
                <span className="apx-phone-hint" aria-hidden="true">00 000 0000</span>
            )}
        </div>
    );
}

const services = [
    {
        title: 'Return Empty Containers',
        text: 'Reserve a slot and coordinate the return at the yard.',
        image: landingAssets.returns,
        icon: Container,
    },
    {
        title: 'Withdraw Empty Containers',
        text: 'Reserve a slot and coordinate the withdrawal at the yard.',
        image: landingAssets.withdrawals,
        icon: Truck,
    },
    {
        title: 'Container Safekeeping',
        text: 'Reserve a slot and coordinate safekeeping at the yard.',
        image: landingAssets.safekeeping,
        icon: Warehouse,
    },
];

const steps = [
    {
        title: 'Reserve Your Booking',
        text: 'Select your container yard, transaction type, date, and available timeslot.',
        icon: CalendarDays,
    },
    {
        title: 'Pay Online',
        text: 'Complete the required payment through the online system.',
        icon: CreditCard,
    },
    {
        title: 'Get Queued',
        text: 'Your queue assignment follows the reserved booking timeslot.',
        icon: Layers3,
    },
    {
        title: 'Go to Yard on Schedule',
        text: 'Arrive at the selected yard according to your booking and yard instructions.',
        icon: Truck,
    },
    {
        title: 'Complete Transaction',
        text: 'Complete your container transaction and retain its digital record.',
        icon: CheckCircle2,
    },
];

const benefits = [
    [
        'Time-Saving',
        'Plan ahead and help reduce avoidable waiting around the yard.',
        Clock3,
    ],
    [
        'Automated Queueing',
        'Keep truck arrivals organized around reserved timeslots.',
        Layers3,
    ],
    ['Online Payments', 'Complete transaction payments conveniently online.', CreditCard],
    [
        'Digitalized Records',
        'Keep booking and transaction information organized.',
        FileCheck2,
    ],
    [
        'Operational Efficiency',
        'Reduce manual coordination between each handoff.',
        Workflow,
    ],
    [
        'Smoother Transactions',
        'Connect booking, payment, queueing, and yard activity.',
        CheckCircle2,
    ],
] as const;

const features = [
    [
        'Online Scheduling',
        'Book by yard, transaction type, date, and available time slot.',
        CalendarDays,
    ],
    [
        'Automated Queueing',
        'Keep truck arrivals organized around reserved booking times.',
        Layers3,
    ],
    [
        'Online Payments',
        'Manage required transaction payments through the system.',
        CreditCard,
    ],
    [
        'Digitalized Records',
        'Access booking and transaction information in one place.',
        Check,
    ],
    [
        'Operational Visibility',
        'Follow the status of a planned yard transaction.',
        Clock3,
    ],
    [
        'Systemized Operations',
        'Coordinate the move from booking through completion.',
        Workflow,
    ],
] as const;

export default function Home({ company }: { company: Company }) {
    const pageRef = useRef<HTMLDivElement>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isLoaderExiting, setIsLoaderExiting] = useState(false);
    const [showBackToTop, setShowBackToTop] = useState(false);
    const [inquirySending, setInquirySending] = useState(false);
    const [inquirySent, setInquirySent] = useState(false);

    useEffect(() => {
        const handleScroll = () => setShowBackToTop(window.scrollY > 120);
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        let cancelled = false;
        let exitTimer = 0;
        let minimumTimer = 0;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const preloadImage = (src: string) =>
            new Promise<void>((resolve) => {
                const image = new Image();
                let settled = false;
                const finish = () => {
                    if (settled) return;
                    settled = true;
                    if (image.naturalWidth > 0 && image.decode) {
                        void image.decode().catch(() => undefined).then(resolve);
                    } else {
                        resolve();
                    }
                };

                image.decoding = 'async';
                image.fetchPriority = 'high';
                image.onload = finish;
                image.onerror = finish;
                image.src = src;
                if (image.complete) finish();
            });

        const images = [
            ...new Set([
                ...Object.values(landingAssets),
                '/images/home/Refined%20CARGOSPACE%20logo%20in%20royal%20blue.png',
                '/images/home/Refined%20CARGOSPACE%20logo%20in%20royal%20blue.png',
            ]),
        ];
        const minimumDuration = new Promise<void>((resolve) => {
            minimumTimer = window.setTimeout(resolve, 2000);
        });

        void Promise.all([
            minimumDuration,
            Promise.all(images.map(preloadImage)),
        ]).then(() => {
            if (cancelled) return;
            document.body.style.overflow = previousOverflow;
            setIsLoaderExiting(true);
            exitTimer = window.setTimeout(() => setIsLoading(false), 320);
        });

        return () => {
            cancelled = true;
            window.clearTimeout(exitTimer);
            window.clearTimeout(minimumTimer);
            document.body.style.overflow = previousOverflow;
        };
    }, []);

    useEffect(() => {
        const root = pageRef.current;
        if (!root) return;
        const reduceMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
        ).matches;
        if (reduceMotion) {
            root.querySelector<HTMLVideoElement>('.apx-hero-video')?.pause();
            return;
        }

        gsap.registerPlugin(ScrollTrigger);
        const context = gsap.context(() => {
            gsap.fromTo(
                '[data-hero-reveal]',
                { y: 22, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.68,
                    stagger: 0.11,
                    ease: 'power3.out',
                    delay: 0.12,
                },
            );

            const flowList = root.querySelector<HTMLOListElement>(
                '.apx-hero-flow ol',
            );
            const flowLabels = root.querySelectorAll<HTMLElement>(
                '.apx-hero-flow-label',
            );
            if (flowList && flowLabels.length) {
                const flowTimeline = gsap.timeline({
                    paused: true,
                    repeat: -1,
                    repeatDelay: 0.45,
                });
                flowTimeline.fromTo(
                    flowList,
                    { autoAlpha: 0 },
                    {
                        autoAlpha: 1,
                        duration: 0.18,
                        ease: 'power1.out',
                    },
                    0,
                );
                flowLabels.forEach((label, index) => {
                    const row = label.closest<HTMLElement>(
                        '.apx-hero-flow-step',
                    );
                    const icon = row?.querySelector<SVGSVGElement>(
                        'svg:first-child',
                    );
                    const check = row?.querySelector<SVGSVGElement>(
                        'svg:last-child',
                    );
                    gsap.set(label, { clipPath: 'inset(0 100% 0 0)' });
                    if (icon) {
                        gsap.set(icon, {
                            autoAlpha: 0,
                            x: -8,
                            scale: 0.86,
                        });
                        flowTimeline.to(
                            icon,
                            {
                                autoAlpha: 1,
                                x: 0,
                                scale: 1,
                                duration: 0.18,
                                ease: 'power2.out',
                            },
                            index * 0.75,
                        );
                    }
                    if (check) {
                        gsap.set(check, {
                            autoAlpha: 0,
                            scale: 0.7,
                            transformOrigin: 'center',
                        });
                    }
                    flowTimeline.to(
                        label,
                        {
                            clipPath: 'inset(0 0% 0 0)',
                            duration: 0.48,
                            ease: 'steps(20)',
                        },
                        index * 0.75 + 0.12,
                    );
                    if (check) {
                        flowTimeline.to(
                            check,
                            {
                                autoAlpha: 1,
                                scale: 1,
                                duration: 0.12,
                                ease: 'power2.out',
                            },
                            index * 0.75 + 0.6,
                        );
                    }
                });
                flowTimeline
                    .to(
                        flowList,
                        {
                            autoAlpha: 0,
                            duration: 0.28,
                            ease: 'power1.in',
                        },
                        4.13,
                    )
                    .set(flowLabels, {
                        clipPath: 'inset(0 100% 0 0)',
                    })
                    .set(
                        root.querySelectorAll<SVGSVGElement>(
                            '.apx-hero-flow-step > svg:first-child',
                        ),
                        { autoAlpha: 0, x: -8, scale: 0.86 },
                    )
                    .set(
                        root.querySelectorAll<SVGSVGElement>(
                            '.apx-hero-flow-step > svg:last-child',
                        ),
                        { autoAlpha: 0, scale: 0.7 },
                    );

                const flowVisibility = ScrollTrigger.create({
                    trigger: '#home',
                    start: 'top bottom',
                    end: 'bottom top',
                    onToggle: (self) =>
                        self.isActive
                            ? flowTimeline.play()
                            : flowTimeline.pause(0),
                });
                if (flowVisibility.isActive) flowTimeline.play();
            }

            gsap.to('.apx-hero-diagonal', {
                yPercent: 12,
                ease: 'none',
                scrollTrigger: {
                    trigger: '#home',
                    start: 'top top',
                    end: 'bottom top',
                    scrub: 0.7,
                },
            });
            gsap.to('.apx-hero-copy', {
                y: 54,
                opacity: 0.38,
                ease: 'none',
                scrollTrigger: {
                    trigger: '#home',
                    start: 'top top',
                    end: 'bottom top',
                    scrub: 0.7,
                },
            });
            gsap.to('.apx-scroll-cue', {
                autoAlpha: 0,
                ease: 'none',
                scrollTrigger: {
                    trigger: '#home',
                    start: 'top top',
                    end: '+=180',
                    scrub: true,
                    invalidateOnRefresh: true,
                },
            });

            root.querySelectorAll<HTMLElement>('[data-reveal]').forEach(
                (element) => {
                    gsap.fromTo(
                        element,
                        { y: 26, opacity: 0 },
                        {
                            y: 0,
                            opacity: 1,
                            duration: 0.68,
                            ease: 'power3.out',
                            immediateRender: false,
                            scrollTrigger: {
                                trigger: element,
                                start: 'top 88%',
                                toggleActions: 'play none none reverse',
                            },
                        },
                    );
                },
            );

            const compactAboutMotion = window.matchMedia(
                '(max-width: 900px)',
            ).matches;
            const aboutTimeline = gsap.timeline({
                scrollTrigger: {
                    trigger: '#about',
                    start: 'top bottom',
                    end: () => {
                        const header = root.querySelector<HTMLElement>(
                            '.site-header, header',
                        );
                        const headerHeight = header?.getBoundingClientRect().height ?? 0;
                        const usableViewport = Math.max(
                            window.innerHeight - headerHeight,
                            1,
                        );
                        // Five-sevenths measured upward from the bottom of
                        // the usable viewport leaves the section top at 2/7
                        // from the top, below the fixed navigation.
                        return `top ${headerHeight + usableViewport * (2 / 7)}px`;
                    },
                    scrub: true,
                    invalidateOnRefresh: true,
                },
            });
            aboutTimeline
                .fromTo(
                    '.apx-about-photo',
                    {
                        clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)',
                    },
                    {
                        clipPath:
                            'polygon(0 0, 94% 0, 88% 100%, 0 100%)',
                        duration: 1.15,
                        ease: 'none',
                    },
                    0,
                )
                .fromTo(
                    '.apx-about-detail',
                    {
                        x: compactAboutMotion ? 28 : 112,
                        opacity: 0,
                        rotate: 3,
                        scale: 0.96,
                    },
                    {
                        x: 0,
                        opacity: 1,
                        rotate: 0,
                        scale: 1,
                        duration: 1.15,
                        ease: 'power3.out',
                    },
                    0,
                )
                .fromTo(
                    '.apx-about-stripe-light',
                    { x: 18, opacity: 0 },
                    { x: 0, opacity: 0.68, duration: 0.7, ease: 'none' },
                    0.12,
                )
                .fromTo(
                    '.apx-about-stripe-blue',
                    { x: 26, opacity: 0 },
                    { x: 0, opacity: 0.68, duration: 0.7, ease: 'none' },
                    0.2,
                )
                .from(
                    '.apx-about-title-line > span',
                    {
                        yPercent: 105,
                        opacity: 0,
                        stagger: 0.14,
                        ease: 'power3.out',
                    },
                    0.16,
                )
                .from(
                    '.apx-about-copy > p',
                    { y: 15, opacity: 0, ease: 'power2.out' },
                    0.44,
                )
                .from(
                    '.apx-proof-list li',
                    {
                        y: 10,
                        opacity: 0,
                        stagger: 0.07,
                        ease: 'power2.out',
                    },
                    0.54,
                )
                .from(
                    '.apx-about-link',
                    { y: 9, opacity: 0, ease: 'power2.out' },
                    0.72,
                );

            const benefitsTimeline = gsap.timeline({
                scrollTrigger: {
                    trigger: '#benefits',
                    start: 'top bottom',
                    end: () => {
                        const header = root.querySelector<HTMLElement>(
                            '.site-header, header',
                        );
                        const headerHeight = header?.getBoundingClientRect().height ?? 0;
                        const usableViewport = Math.max(
                            window.innerHeight - headerHeight,
                            1,
                        );
                        return `top ${headerHeight + usableViewport * (2 / 7)}px`;
                    },
                    scrub: true,
                    invalidateOnRefresh: true,
                },
            });
            benefitsTimeline
                .fromTo(
                    '.apx-benefit-photo img',
                    {
                        clipPath:
                            'polygon(16% 0, 16% 0, 0 100%, 0 100%)',
                    },
                    {
                        clipPath: 'polygon(16% 0, 100% 0, 84% 100%, 0 100%)',
                        ease: 'none',
                    },
                    0,
                );
            root.querySelectorAll<HTMLElement>('.apx-benefit-row').forEach(
                (row, index) => {
                    gsap.fromTo(
                        row,
                        { y: 22, opacity: 0 },
                        {
                            y: 0,
                            opacity: 1,
                            duration: 0.55,
                            delay: index * 0.06,
                            ease: 'power2.out',
                            immediateRender: false,
                            scrollTrigger: {
                                trigger: row,
                                start: 'top 88%',
                                toggleActions: 'play none none reverse',
                            },
                        },
                    );
                },
            );

            if (!compactAboutMotion) {
                gsap.to('.apx-about-photo img', {
                    yPercent: -3.5,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: '#about',
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: 0.8,
                    },
                });
                gsap.to('.apx-about-detail img', {
                    yPercent: 5,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: '#about',
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: 0.8,
                    },
                });
            }

            const servicesTimeline = gsap.timeline({
                scrollTrigger: {
                    trigger: '.apx-service-grid',
                    start: 'top bottom',
                    end: 'top 33.3333%',
                    scrub: true,
                    invalidateOnRefresh: true,
                },
            });
            const servicesAreMobile = window.matchMedia(
                '(max-width: 1000px)',
            ).matches;
            gsap.set('.apx-service-card', { visibility: 'hidden' });
            servicesTimeline.set('.apx-service-card', {
                visibility: 'visible',
            }, 0);
            servicesTimeline.from(
                '.apx-service-card',
                {
                    x: servicesAreMobile
                        ? 180
                        : () => Math.min(window.innerWidth * 0.42, 620),
                    y: servicesAreMobile
                        ? 260
                        : () => Math.max(window.innerHeight * 0.7, 420),
                    rotation: -7,
                    stagger: 0.28,
                    ease: 'power2.out',
                },
                0,
            );
            root.querySelectorAll<HTMLElement>(
                '.apx-service-card > img',
            ).forEach((image, index) => {
                gsap.to(image, {
                    yPercent: 4 + index * 2,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: image.parentElement,
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: 0.6,
                    },
                });
            });

            const processSteps = Array.from(
                root.querySelectorAll<HTMLElement>('.apx-step'),
            );
            const processLineFill = root.querySelector<HTMLElement>(
                '.apx-process-line-fill',
            );
            root.querySelectorAll<HTMLElement>('.apx-step').forEach(
                (step, index) => {
                    gsap.fromTo(
                        step,
                        { y: 15, opacity: 0 },
                        {
                            y: 0,
                            opacity: 1,
                            duration: 0.48,
                            ease: 'power2.out',
                            immediateRender: false,
                            scrollTrigger: {
                                trigger: step,
                                start: 'top 80%',
                                toggleActions: 'play none none reverse',
                            },
                        },
                    );
                    ScrollTrigger.create({
                        trigger: step,
                        start: 'top 60%',
                        onEnter: () => {
                            step.classList.add('is-active');
                            if (processLineFill) {
                                gsap.to(processLineFill, {
                                    scaleY: (index + 1) / processSteps.length,
                                    duration: 0.45,
                                    delay: 0.25,
                                    ease: 'power2.out',
                                    overwrite: 'auto',
                                });
                            }
                        },
                        onLeaveBack: () => {
                            step.classList.remove('is-active');
                            if (processLineFill) {
                                gsap.to(processLineFill, {
                                    scaleY: index / processSteps.length,
                                    duration: 0.35,
                                    ease: 'power2.out',
                                    overwrite: 'auto',
                                });
                            }
                        },
                    });
                },
            );

            if (root.querySelector('#features') && root.querySelector('.apx-device-photo')) {
                gsap.fromTo(
                    '.apx-device-photo',
                    { x: 64, y: 24, opacity: 0 },
                    {
                        x: 0,
                        y: 0,
                        opacity: 1,
                        duration: 0.85,
                        ease: 'power3.out',
                        immediateRender: false,
                        scrollTrigger: {
                            trigger: '#features',
                            start: 'top 70%',
                            toggleActions: 'play none none reverse',
                        },
                    },
                );
            }
            root.querySelectorAll<HTMLElement>('.apx-feature-row').forEach(
                (feature) => {
                    ScrollTrigger.create({
                        trigger: feature,
                        start: 'top 70%',
                        end: 'bottom 38%',
                        onToggle: (self) =>
                            feature.classList.toggle(
                                'is-active',
                                self.isActive,
                            ),
                    });
                },
            );

            gsap.to('.apx-operations-photo', {
                yPercent: 10,
                ease: 'none',
                scrollTrigger: {
                    trigger: '#operations',
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 0.75,
                },
            });
            gsap.fromTo(
                '.apx-cta-shape',
                { xPercent: 34, opacity: 0.25 },
                {
                    xPercent: 0,
                    opacity: 1,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: '#final-cta',
                        start: 'top bottom',
                        end: 'center center',
                        scrub: 0.55,
                    },
                },
            );
            const footer = document.querySelector<HTMLElement>(
                '.site-footer#contact',
            );
            if (footer) {
                gsap.fromTo(
                    footer,
                    { y: 14, opacity: 0.88 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.55,
                        ease: 'power2.out',
                        immediateRender: false,
                        scrollTrigger: {
                            trigger: footer,
                            start: 'top 92%',
                            toggleActions: 'play none none reverse',
                        },
                    },
                );
            }
        }, root);

        return () => context.revert();
    }, []);

    return (
        <PublicLayout active="home" company={company}>
            <Seo
                title="CARGOSPACE BOOKING | Book Smarter. Move Faster."
                description={`Experience a smarter way to manage container yard transactions. Reserve your schedule, pay online, and get automatically queued \u2014 all in one seamless digital process designed to save time and keep your business moving.`}
            />
            {isLoading && (
                <div
                    className={`apx-page-loader${isLoaderExiting ? ' is-exiting' : ''}`}
                    role="status"
                    aria-live="polite"
                >
                    <div className="apx-page-loader-content">
                        <span className="apx-page-loader-mark">
                            <img
                                src="/images/home/Refined%20CARGOSPACE%20logo%20in%20royal%20blue.png"
                                alt=""
                                width="96"
                                height="60"
                            />
                        </span>
                        <p className="apx-page-loader-brand">
                            CARGOSPACE <span>BOOKING</span>
                        </p>
                        <p className="apx-page-loader-message">
                            Preparing the page...
                        </p>
                        <span className="apx-page-loader-track">
                            <span />
                        </span>
                    </div>
                </div>
            )}
            <div className="apx-landing" ref={pageRef}>
                <section
                    className="apx-hero"
                    id="home"
                    aria-labelledby="hero-title"
                >
                    <div
                        className="hero-static-image"
                        style={{
                            backgroundImage: `url('${landingAssets.hero}')`,
                        }}
                        aria-hidden="true"
                    />
                    <video
                        className="apx-hero-video"
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="auto"
                        poster={landingAssets.hero}
                        aria-hidden="true"
                        tabIndex={-1}
                    >
                        <source src="/images/home/apx.mp4" type="video/mp4" />
                    </video>
                    <div className="apx-hero-wash" aria-hidden="true" />
                    <div className="apx-hero-diagonal" aria-hidden="true" />
                    <div className="apx-hero-copy container">
                        <SectionLabel light>
                            CONTAINER YARD BOOKING &amp; OPERATIONS
                        </SectionLabel>
                        <h1 id="hero-title" data-hero-reveal>
                            <em>Book Smarter.</em>
                            <span>Move Faster.</span>
                        </h1>
                        <p data-hero-reveal>
                            Experience a smarter way to manage container yard
                            transactions. Reserve your schedule, pay online, and
                            get automatically queued &mdash; all in one seamless
                            digital process designed to save time and keep your
                            business moving.
                        </p>
                        <ul
                            className="apx-hero-checks"
                            aria-label="Key booking benefits"
                            data-hero-reveal
                        >
                            {[
                                'Return Container',
                                'Withdraw Container',
                                'Safe Keeping Container',
                            ].map((label) => (
                                <li key={label}>
                                    <CheckCircle2
                                        size={17}
                                        aria-hidden="true"
                                    />
                                    <span>{label}</span>
                                </li>
                            ))}
                        </ul>
                        <div className="apx-hero-actions" data-hero-reveal>
                            <a
                                href="#how-it-works"
                                className="button button-outline-light"
                            >
                                How It Works
                                <ArrowDown size={16} />
                            </a>
                            <Link
                                href="/login"
                                className="button button-primary"
                            >
                                <CalendarDays size={17} />
                                Book Now
                                <ArrowRight size={16} />
                            </Link>
                        </div>
                    </div>
                    <div className="apx-hero-bottom">
                        <a
                            className="apx-scroll-cue"
                            href="/#about"
                            onClick={(event) => {
                                const section = document.getElementById('about');
                                if (!section) return;

                                event.preventDefault();
                                const headerHeight =
                                    document
                                        .querySelector('.site-header')
                                        ?.getBoundingClientRect().height ?? 72;
                                const destinationY = Math.max(
                                    0,
                                    section.getBoundingClientRect().top +
                                        window.scrollY -
                                        headerHeight,
                                );
                                window.history.pushState(
                                    null,
                                    '',
                                    `${window.location.pathname}#about`,
                                );

                                if (
                                    window.matchMedia(
                                        '(prefers-reduced-motion: reduce)',
                                    ).matches
                                ) {
                                    window.scrollTo({
                                        top: destinationY,
                                        behavior: 'auto',
                                    });
                                    return;
                                }

                                const rootStyle = document.documentElement.style;
                                const previousScrollBehavior =
                                    rootStyle.scrollBehavior;
                                rootStyle.scrollBehavior = 'auto';
                                const scrollPosition = { y: window.scrollY };
                                const distance = Math.abs(
                                    destinationY - scrollPosition.y,
                                );
                                gsap.to(scrollPosition, {
                                    y: destinationY,
                                    duration: gsap.utils.clamp(
                                        1.15,
                                        2.25,
                                        distance / 1500,
                                    ),
                                    ease: 'power2.inOut',
                                    overwrite: true,
                                    onUpdate: () =>
                                        window.scrollTo(0, scrollPosition.y),
                                    onComplete: () => {
                                        rootStyle.scrollBehavior =
                                            previousScrollBehavior;
                                        window.scrollTo(0, destinationY);
                                    },
                                });
                            }}
                        >
                            <span className="apx-scroll-cue-icon">
                                <CircleChevronsDown size={32} strokeWidth={1.5} aria-hidden="true" />
                            </span>
                            <span>Scroll to explore</span>
                        </a>
                        <div
                            className="apx-hero-flow-wrap"
                            role="group"
                            aria-label="Booking to completion"
                        >
                            <div className="apx-hero-flow">
                                <p className="apx-hero-flow-kicker">
                                    BOOKING TO COMPLETION
                                </p>
                                <ol>
                                    {[
                                        {
                                            icon: CalendarDays,
                                            title: 'Book Online',
                                        },
                                        {
                                            icon: CreditCard,
                                            title: 'Pay Online',
                                        },
                                        {
                                            icon: Layers3,
                                            title: 'Get Queued',
                                        },
                                        {
                                            icon: Truck,
                                            title: 'Arrive on Schedule',
                                        },
                                        {
                                            icon: CheckCircle2,
                                            title: 'Complete Transaction',
                                        },
                                    ].map(({ icon: Icon, title }) => (
                                        <li
                                            className="apx-hero-flow-step"
                                            key={title}
                                        >
                                            <Icon
                                                size={24}
                                                aria-hidden="true"
                                            />
                                            <strong>
                                                <span className="apx-hero-flow-label">
                                                    {title}
                                                </span>
                                            </strong>
                                            <Check
                                                size={17}
                                                aria-hidden="true"
                                            />
                                        </li>
                                    ))}
                                </ol>
                            </div>
                        </div>
                    </div>
                </section>

                <section
                    className="apx-about"
                    id="about"
                    aria-labelledby="about-title"
                >
                    <div className="apx-about-inner container">
                        <div className="apx-about-art" aria-hidden="true">
                            <div className="apx-about-photo">
                                <img
                                    src={landingAssets.about}
                                    alt=""
                                    loading="lazy"
                                    width="1400"
                                    height="520"
                                />
                                <span className="apx-about-stripe-light" />
                                <span className="apx-about-stripe-blue" />
                            </div>
                            <div className="apx-about-detail">
                                <img
                                    src={landingAssets.aboutDetail}
                                    alt=""
                                    loading="lazy"
                                    width="900"
                                    height="600"
                                />
                            </div>
                            <div className="apx-about-caption">
                                <strong>CARGOSPACE BOOKING</strong>
                                <span>CONTAINER YARD OPERATIONS</span>
                            </div>
                        </div>
                        <div className="apx-about-copy">
                            <SectionLabel>
                                ABOUT CARGOSPACE &mdash; CONTAINER YARD OPERATIONS
                            </SectionLabel>
                            <h2 id="about-title">
                                <span className="apx-about-title-line">
                                    <span>Smarter Booking.</span>
                                </span>
                                <span className="apx-about-title-line apx-about-title-accent">
                                    <span>Better Yard Operations.</span>
                                </span>
                            </h2>
                            <p>
                                CARGOSPACE BOOKING simplifies container yard
                                transactions by bringing online booking,
                                digital payments, automated queueing, and yard
                                operations into one connected platform. Reserve
                                your schedule, reduce unnecessary waiting, and
                                experience a more organized way to move
                                containers.
                            </p>
                            <ul className="apx-proof-list">
                                {[
                                    { icon: CalendarDays, label: 'Convenient Online Booking' },
                                    { icon: Layers3, label: 'Automated Queueing' },
                                    { icon: Workflow, label: 'Streamlined Transactions' },
                                    { icon: FileCheck2, label: 'Accessible Digital Records' },
                                ].map(({ icon: Icon, label }) => (
                                    <li key={label}>
                                    <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
                                        <span>{label}</span>
                                    </li>
                                ))}
                            </ul>
                            <a
                                className="apx-about-link"
                                href="#services"
                                onClick={(event) => handleLandingSectionLink(event, 'services')}
                            >
                                See Our Services
                                <ArrowRight size={17} aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                    <div className="apx-about-feature-banner">
                        <div className="apx-about-feature-label">FEATURES</div>
                        <div className="apx-about-feature-marquee">
                            <div className="apx-about-feature-track">
                                {[...[
                                    [CalendarDays, 'Online Yard Booking'],
                                    [Clock3, 'Real-Time Slot Availability'],
                                    [CreditCard, 'Digital Payments'],
                                    [Layers3, 'Automated Queue Assignment'],
                                    [Container, 'Container Return Scheduling'],
                                    [Truck, 'Container Withdrawal Scheduling'],
                                    [Warehouse, 'Yard Safekeeping Management'],
                                    [CheckCircle2, 'Driver and Truck Registration'],
                                    [FileCheck2, 'Digital Transaction Records'],
                                    [Workflow, 'Booking Status Notifications'],
                                ], ...[
                                    [CalendarDays, 'Online Yard Booking'],
                                    [Clock3, 'Real-Time Slot Availability'],
                                    [CreditCard, 'Digital Payments'],
                                    [Layers3, 'Automated Queue Assignment'],
                                    [Container, 'Container Return Scheduling'],
                                    [Truck, 'Container Withdrawal Scheduling'],
                                    [Warehouse, 'Yard Safekeeping Management'],
                                    [CheckCircle2, 'Driver and Truck Registration'],
                                    [FileCheck2, 'Digital Transaction Records'],
                                    [Workflow, 'Booking Status Notifications'],
                                ]].map(([Icon, label], index) => {
                                    const FeatureIcon = Icon as typeof CalendarDays;
                                    return (
                                        <span className="apx-about-feature-item" key={`${label}-${index}`}>
                                            <FeatureIcon size={21} aria-hidden="true" />
                                            <strong>{String(label)}</strong>
                                        </span>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </section>

                <section
                    className="apx-features-legacy"
                    id="features-legacy"
                    aria-labelledby="features-title"
                >
                    <div className="apx-feature-intro">
                        <SectionLabel>THE OPERATIONAL TOOLKIT</SectionLabel>
                        <h2 id="features-title" data-reveal>
                            Connected Tools for Real Yard Work.
                        </h2>
                        <p data-reveal>
                            Everything you need to book, pay, queue, track, and
                            complete yard transactions — all in one organized
                            system.
                        </p>
                        <a href="#operations" className="apx-text-link">
                            Explore the workflow <ArrowRight size={16} />
                        </a>
                    </div>
                    <div className="apx-device-photo">
                        <img src={landingAssets.platform} alt="Screenshot of the CARGOSPACE booking form and scheduling workflow" loading="lazy" width="1440" height="2700" />
                    </div>
                    <div className="apx-feature-panel">
                        {features.map(([title, text, Icon]) => (
                            <article className="apx-feature-row" key={title}>
                                <Icon size={21} />
                                <div><h3>{title}</h3><p>{text}</p></div>
                            </article>
                        ))}
                    </div>
                </section>

                <section
                    className="apx-services"
                    id="services"
                    aria-labelledby="services-title"
                >
                    <div className="apx-services-inner container">
                        <div className="apx-services-intro" data-reveal>
                            <SectionLabel>OUR SERVICES</SectionLabel>
                            <h2 id="services-title">
                                The Right Service for Every Move.
                            </h2>
                            <p>
                                Choose the yard service you need and coordinate
                                each container transaction through one clear,
                                connected process.
                            </p>
                        </div>
                        <div className="apx-service-grid">
                            {services.map(
                                ({ title, text, image, icon: Icon }, index) => (
                                    <Link
                                        href="/login"
                                        className={`apx-service-card apx-service-card-${index + 1}`}
                                        key={title}
                                    >
                                        <img
                                            className={
                                                index > 0
                                                    ? 'apx-service-image apx-service-image-flipped'
                                                    : 'apx-service-image'
                                            }
                                            src={image}
                                            alt=""
                                            loading="lazy"
                                            width="700"
                                            height="430"
                                        />
                                        <span className="apx-service-shade" />
                                        <span className="apx-service-title">
                                            <Icon size={27} />
                                            <strong>{title}</strong>
                                        </span>
                                        <span className="apx-service-description">
                                            {text}
                                        </span>
                                        <span className="apx-service-action">
                                            Select service
                                            <ArrowRight size={15} />
                                        </span>
                                    </Link>
                                ),
                            )}
                        </div>
                    </div>
                </section>

                <section
                    className="apx-benefits"
                    id="benefits"
                    aria-labelledby="benefits-title"
                >
                    <div className="apx-benefit-photo">
                        <img
                            src={landingAssets.worker}
                            alt="CARGOSPACE yard team member coordinating a container move"
                            loading="lazy"
                            width="700"
                            height="430"
                        />
                    </div>
                    <div className="apx-benefit-heading">
                        <SectionLabel>WHY SCHEDULE AHEAD</SectionLabel>
                        <div data-reveal>
                            <h2 id="benefits-title">
                                Better Planning.
                                <br />
                                <em>Smoother Operations.</em>
                            </h2>
                            <p>
                                Reserve your timeslot, reduce unnecessary waiting,
                                and keep each yard transaction on schedule.
                            </p>
                        </div>
                        <a
                            className="apx-benefit-link"
                            href="#how-it-works"
                            onClick={(event) => handleLandingSectionLink(event, 'how-it-works')}
                        >
                            Explore how it works <ArrowRight size={18} />
                        </a>
                    </div>
                    <div className="apx-benefit-list">
                        {benefits.map(([title, text, Icon], index) => (
                            <article className="apx-benefit-row" key={title}>
                                <Icon size={42} strokeWidth={1.7} aria-hidden="true" />
                                <div>
                                    <h3>{title}</h3>
                                    <p>{text}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                <section
                    className="apx-process"
                    id="how-it-works"
                    aria-labelledby="process-title"
                >
                    <div className="apx-process-intro">
                        <SectionLabel light>HOW IT WORKS</SectionLabel>
                        <div data-reveal>
                            <h2 id="process-title">
                                From Booking to{' '}
                                <span className="apx-process-title-nowrap">
                                    Yard Completion.
                                </span>
                            </h2>
                            <p>
                                Each step is designed to reduce delays and keep your
                                container move on track.
                            </p>
                        </div>
                    </div>
                    <div className="apx-process-track">
                        <div className="apx-process-line">
                            <span className="apx-process-line-fill" />
                        </div>
                        {steps.map(({ title, text, icon: Icon }, index) => (
                            <article className="apx-step" key={title}>
                                <span className="apx-step-icon">
                                    <Icon size={27} strokeWidth={1.8} />
                                </span>
                                <div className="apx-step-heading">
                                    <span className="apx-step-number">
                                        0{index + 1}
                                    </span>
                                    <h3>{title}</h3>
                                </div>
                                <p>{text}</p>
                            </article>
                        ))}
                    </div>
                </section>

                <section
                    className="apx-features-legacy"
                    id="features-legacy"
                    aria-labelledby="features-title"
                >
                    <div className="apx-feature-intro">
                        <SectionLabel>THE OPERATIONAL TOOLKIT</SectionLabel>
                        <h2 id="features-title" data-reveal>
                            Connected Tools for Real Yard Work.
                        </h2>
                        <p data-reveal>
                            Everything you need to book, pay, queue, track, and
                            complete yard transactions — all in one organized
                            system.
                        </p>
                        <a href="#operations" className="apx-text-link">
                            Explore the workflow <ArrowRight size={16} />
                        </a>
                    </div>
                    <div className="apx-device-photo">
                        <img
                            src={landingAssets.platform}
                            alt="Screenshot of the CARGOSPACE booking form and scheduling workflow"
                            loading="lazy"
                            width="1440"
                            height="2700"
                        />
                    </div>
                    <div className="apx-feature-panel">
                        {features.map(([title, text, Icon]) => (
                            <article className="apx-feature-row" key={title}>
                                <Icon size={21} />
                                <div>
                                    <h3>{title}</h3>
                                    <p>{text}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                <section
                    className="apx-operations"
                    id="operations"
                    aria-labelledby="operations-title"
                >
                    <div
                        className="apx-operations-photo"
                        style={{
                            backgroundImage: `url('${landingAssets.operations}')`,
                        }}
                        aria-hidden="true"
                    />
                    <div className="apx-operations-shade" aria-hidden="true" />
                    <span
                        className="apx-operations-stripe-light"
                        aria-hidden="true"
                    />
                    <span
                        className="apx-operations-stripe-blue"
                        aria-hidden="true"
                    />
                    <div className="apx-operations-copy container">
                        <div data-reveal>
                            <SectionLabel light>
                                CARGOSPACE BOOKING
                            </SectionLabel>
                            <h2 id="operations-title">
                                One Platform.
                                <br />
                                <em>Book, Coordinate, Complete.</em>
                            </h2>
                            <p>
                                Manage each yard step through a simpler, more
                                efficient operating process.
                            </p>
                        </div>
                        <div className="apx-signals">
                            {[
                                { icon: CalendarDays, label: 'Book Online' },
                                { icon: CreditCard, label: 'Pay Online' },
                                { icon: Truck, label: 'Move on Schedule' },
                            ].map(({ icon: Icon, label }) => (
                                <div key={label}>
                                    <Icon size={27} />
                                    <strong>{label}</strong>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section
                    className="apx-contact"
                    id="contact"
                    aria-labelledby="contact-title"
                >
                    <div className="apx-contact-inner container">
                        <div className="apx-contact-info">
                            <SectionLabel>CONTACT CARGOSPACE BOOKING</SectionLabel>
                            <h2 id="contact-title">
                                Connect With the CARGOSPACE Team.
                            </h2>
                            <p>
                                Have a question about booking, payments, or yard
                                operations? Our team is ready to help.
                            </p>
                            <div className="apx-contact-details">
                                <a href="mailto:apxlogistics@gmail.com">
                                    <Mail size={20} />
                                    <span>apxlogistics@gmail.com</span>
                                </a>
                                <a href="mailto:info@apxlogistics.com">
                                    <Mail size={20} />
                                    <span>info@apxlogistics.com</span>
                                </a>
                                <a href="tel:09123456879">
                                    <Smartphone size={20} />
                                    <span>09123456879</span>
                                </a>
                                <a href="tel:1234567">
                                    <PhoneCall size={20} />
                                    <span>123-4567</span>
                                </a>
                                <a href="https://www.facebook.com/apxlogisticsph" target="_blank" rel="noreferrer">
                                    <span className="apx-facebook-icon" aria-hidden="true">f</span>
                                    <span>facebook.com/apxlogisticsph</span>
                                </a>
                                <a href="https://maps.app.goo.gl/uhWCzdsJyzPTsnRv7" target="_blank" rel="noreferrer">
                                    <MapPin size={20} />
                                    <span>Front of Toyota Phils beside Daystar Industrial, Pulong, Brgy. Sta. Cruz, Sta. Rosa, Laguna</span>
                                </a>
                            </div>
                            <div className="apx-contact-map" aria-label="CARGOSPACE BOOKING location map">
                                <iframe
                                    title="CARGOSPACE BOOKING location"
                                    src="https://www.openstreetmap.org/export/embed.html?bbox=121.080605%2C14.272566%2C121.083805%2C14.274966&layer=mapnik&marker=14.273766%2C121.082205"
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                />
                            </div>
                        </div>
                        <div className="apx-contact-panel">
                            {inquirySent ? (
                                <div className="apx-contact-success" role="status">
                                    <div className="apx-contact-success-badge">
                                        <CheckCircle2 size={42} aria-hidden="true" />
                                        <span>SENT</span>
                                    </div>
                                    <h3>Thank you for contacting CARGOSPACE.</h3>
                                    <p>
                                        Your inquiry has been received. We will get back to you through your submitted email or phone number as soon as possible.
                                    </p>
                                    <button type="button" className="button button-primary" onClick={() => setInquirySent(false)}>
                                        Send another inquiry <Send size={17} />
                                    </button>
                                </div>
                            ) : <form
                                className="apx-contact-form"
                                onSubmit={(event) => {
                                    event.preventDefault();
                                    const form = event.currentTarget;
                                    const data = new FormData(form);
                                    const fullName = String(data.get('full_name') ?? '').trim();
                                    const email = String(data.get('email') ?? '').trim();
                                    const phone = String(data.get('phone') ?? '').trim();
                                    const companyName = String(data.get('company_name') ?? '').trim();
                                    const inquiryType = String(data.get('inquiry_type') ?? '').trim();
                                    const message = String(data.get('message') ?? '').trim();

                                    if (!fullName) {
                                        toast.error('Enter your full name.');
                                        return;
                                    }
                                    if (!companyName) {
                                        toast.error('Enter your company name.');
                                        return;
                                    }
                                    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                                        toast.error('Enter a valid email address.');
                                        return;
                                    }
                                    if (!/^09\d{2} \d{3} \d{4}$/.test(phone)) {
                                        toast.error('Enter a complete phone number in the format 09XX XXX XXXX.');
                                        return;
                                    }
                                    if (!inquiryType) {
                                        toast.error('Select an inquiry type.');
                                        return;
                                    }
                                    if (!message) {
                                        toast.error('Enter a message before sending.');
                                        return;
                                    }

                                    setInquirySending(true);
                                    const csrf = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') ?? '';
                                    fetch('/contact', {
                                        method: 'POST',
                                        body: data,
                                        credentials: 'same-origin',
                                        headers: {
                                            Accept: 'application/json',
                                            'X-Requested-With': 'XMLHttpRequest',
                                            'X-CSRF-TOKEN': csrf,
                                        },
                                    })
                                        .then(async (response) => {
                                            const payload = await response.json().catch(() => ({}));
                                            if (!response.ok) {
                                                const firstError = Object.values(payload.errors ?? {})[0];
                                                throw new Error(typeof firstError === 'string' ? firstError : Array.isArray(firstError) ? String(firstError[0]) : payload.message ?? 'Unable to send your inquiry.');
                                            }
                                            setInquirySent(true);
                                            toast.success('Inquiry sent successfully.');
                                        })
                                        .catch((error: unknown) => {
                                            toast.error(error instanceof Error ? error.message : 'Unable to send your inquiry.');
                                        })
                                        .finally(() => setInquirySending(false));
                                }}
                            >
                                <label>
                                    <span>Full name <b aria-hidden="true">*</b></span>
                                    <input type="text" name="full_name" required autoComplete="name" placeholder="Enter your full name" />
                                </label>
                                <label>
                                    <span>Company name <b aria-hidden="true">*</b></span>
                                    <input type="text" name="company_name" required autoComplete="organization" placeholder="Enter company name" />
                                </label>
                                <label>
                                    <span>Email <b aria-hidden="true">*</b></span>
                                    <input type="email" name="email" required placeholder="company@email.com" />
                                </label>
                                <label>
                                    <span>Phone number <b aria-hidden="true">*</b></span>
                                    <MobilePhoneInput />
                                </label>
                                <label className="apx-contact-form-full">
                                    <span>Inquiry type <b aria-hidden="true">*</b></span>
                                    <InquiryTypeSelect name="inquiry_type" />
                                </label>
                                <label className="apx-contact-form-full">
                                    <span>Message <b aria-hidden="true">*</b></span>
                                    <textarea name="message" required rows={5} placeholder="How can we help?" />
                                </label>
                                <button type="submit" className="button button-primary" disabled={inquirySending}>
                                    {inquirySending ? <><LoaderCircle size={17} className="apx-submit-spinner" /> Sending…</> : <>Send inquiry <Send size={17} /></>}
                                </button>
                            </form>}
                        </div>
                    </div>
                </section>

                <section
                    className="apx-cta"
                    id="final-cta"
                    aria-labelledby="cta-title"
                >
                    <div className="apx-cta-shape" aria-hidden="true" />
                    <div className="apx-cta-inner container">
                        <div>
                            <SectionLabel>
                                MAKE THE NEXT MOVE COUNT
                            </SectionLabel>
                            <h2 id="cta-title" data-reveal>
                                Start with a Schedule
                                <br />
                                That Works.
                            </h2>
                        </div>
                        <span className="apx-cta-rule" aria-hidden="true" />
                        <p data-reveal>
                            Plan your container yard activity with CARGOSPACE BOOKING
                            Logistics and experience a more organized,
                            efficient, and convenient process.
                        </p>
                        <Link
                            href="/login"
                            className="button button-primary"
                            data-reveal
                        >
                            <CalendarDays size={17} />
                            Book Now
                            <ArrowRight size={17} />
                        </Link>
                    </div>
                </section>
            </div>
            <button
                type="button"
                className={`apx-back-to-top${showBackToTop ? ' is-visible' : ''}`}
                aria-label="Back to top"
                aria-hidden={!showBackToTop}
                tabIndex={showBackToTop ? 0 : -1}
                onClick={() => {
                    if (
                        window.matchMedia(
                            '(prefers-reduced-motion: reduce)',
                        ).matches
                    ) {
                        window.scrollTo({ top: 0, behavior: 'auto' });
                        return;
                    }

                    const rootStyle = document.documentElement.style;
                    const previousScrollBehavior = rootStyle.scrollBehavior;
                    rootStyle.scrollBehavior = 'auto';
                    const scrollPosition = { y: window.scrollY };
                    const distance = Math.abs(scrollPosition.y);
                    gsap.to(scrollPosition, {
                        y: 0,
                        duration: gsap.utils.clamp(
                            1.15,
                            2.25,
                            distance / 1500,
                        ),
                        ease: 'power2.inOut',
                        overwrite: true,
                        onUpdate: () => window.scrollTo(0, scrollPosition.y),
                        onComplete: () => {
                            rootStyle.scrollBehavior = previousScrollBehavior;
                            window.scrollTo(0, 0);
                        },
                    });
                }}
            >
                <ArrowUp size={19} strokeWidth={2.2} aria-hidden="true" />
            </button>
        </PublicLayout>
    );
}
