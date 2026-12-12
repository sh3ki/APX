import { Link } from '@inertiajs/react';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
    ArrowDown,
    ArrowRight,
    CalendarDays,
    Check,
    CheckCircle2,
    Clock3,
    CreditCard,
    Layers3,
    Truck,
    Container,
    Warehouse,
    Workflow,
} from 'lucide-react';
import PublicLayout from '@/components/layout/PublicLayout';
import SectionLabel from '@/components/shared/SectionLabel';
import Seo from '@/components/shared/Seo';
import type { Company } from '@/types/apx';

// Keep the home page photography in one place so supplied APX assets can be
// swapped in without changing the section components.
const landingAssets = {
    hero: '/images/home/hero-yard.webp',
    about: '/images/home/about-yard.webp',
    aboutDetail: '/images/about/company-story-yard.webp',
    returns: '/images/services/yard-lanes.webp',
    withdrawals: '/images/services/container-handling.webp',
    safekeeping: '/images/services/yard-operations.webp',
    worker: '/images/contact/contact-yard.webp',
    platform: '/images/home/booking-ui.png',
    operations: '/images/home/operations-sunset.webp',
};

const services = [
    {
        title: 'Empty Container Returns',
        text: 'Reserve an arrival window and coordinate the return at the selected yard.',
        image: landingAssets.returns,
        icon: Container,
    },
    {
        title: 'Empty Container Withdrawals',
        text: 'Plan container collection and truck activity with the yard team.',
        image: landingAssets.withdrawals,
        icon: Truck,
    },
    {
        title: 'Container Safekeeping',
        text: 'Coordinate yard storage as part of your container movement plan.',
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
    ],
    [
        'Automated Queueing',
        'Keep truck arrivals organized around reserved timeslots.',
    ],
    ['Online Payments', 'Complete transaction payments conveniently online.'],
    [
        'Digitalized Records',
        'Keep booking and transaction information organized.',
    ],
    [
        'Operational Efficiency',
        'Reduce manual coordination between each handoff.',
    ],
    [
        'Smoother Transactions',
        'Connect booking, payment, queueing, and yard activity.',
    ],
];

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

            gsap.fromTo(
                '.apx-about-photo',
                { clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)' },
                {
                    clipPath: 'polygon(0 0, 100% 0, 84% 100%, 0 100%)',
                    ease: 'none',
                    immediateRender: false,
                    scrollTrigger: {
                        trigger: '#about',
                        start: 'top 78%',
                        end: 'center 46%',
                        scrub: 0.6,
                    },
                },
            );
            gsap.fromTo(
                '.apx-about-geometry',
                { xPercent: -28 },
                {
                    xPercent: 0,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: '#about',
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: 0.8,
                    },
                },
            );

            gsap.fromTo(
                '.apx-service-card',
                { x: 36, opacity: 0 },
                {
                    x: 0,
                    opacity: 1,
                    duration: 0.62,
                    stagger: 0.12,
                    ease: 'power3.out',
                    immediateRender: false,
                    scrollTrigger: {
                        trigger: '#services',
                        start: 'top 76%',
                        toggleActions: 'play none none reverse',
                    },
                },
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

            const verticalProcess =
                window.matchMedia('(max-width: 760px)').matches;
            gsap.fromTo(
                '.apx-process-line-fill',
                verticalProcess ? { scaleY: 0 } : { scaleX: 0 },
                {
                    ...(verticalProcess ? { scaleY: 1 } : { scaleX: 1 }),
                    ease: 'none',
                    transformOrigin: verticalProcess
                        ? 'top center'
                        : 'left center',
                    scrollTrigger: {
                        trigger: '#how-it-works',
                        start: 'top 62%',
                        end: 'bottom 52%',
                        scrub: 0.45,
                    },
                },
            );
            const processIsMobile =
                window.matchMedia('(max-width: 760px)').matches;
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
                                trigger: processIsMobile
                                    ? step
                                    : '#how-it-works',
                                start: processIsMobile
                                    ? 'top 85%'
                                    : `top ${78 - index * 7}%`,
                                toggleActions: 'play none none reverse',
                            },
                        },
                    );
                    ScrollTrigger.create({
                        trigger: processIsMobile ? step : '#how-it-works',
                        start: processIsMobile
                            ? 'top 64%'
                            : `top ${72 - index * 7}%`,
                        end: processIsMobile ? 'bottom 42%' : undefined,
                        onToggle: (self) =>
                            step.classList.toggle('is-active', self.isActive),
                    });
                },
            );

            gsap.fromTo(
                '.apx-benefit-photo',
                { clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)' },
                {
                    clipPath: 'polygon(0 0, 100% 0, 83% 100%, 0 100%)',
                    ease: 'none',
                    immediateRender: false,
                    scrollTrigger: {
                        trigger: '#benefits',
                        start: 'top 80%',
                        end: 'center 50%',
                        scrub: 0.55,
                    },
                },
            );
            gsap.fromTo(
                '.apx-benefit-row',
                { x: 22, opacity: 0 },
                {
                    x: 0,
                    opacity: 1,
                    duration: 0.55,
                    stagger: 0.09,
                    ease: 'power2.out',
                    immediateRender: false,
                    scrollTrigger: {
                        trigger: '#benefits',
                        start: 'top 72%',
                        toggleActions: 'play none none reverse',
                    },
                },
            );
            root.querySelectorAll<HTMLElement>('.apx-benefit-row').forEach(
                (row) => {
                    ScrollTrigger.create({
                        trigger: row,
                        start: 'top 68%',
                        end: 'bottom 38%',
                        onToggle: (self) =>
                            row.classList.toggle('is-active', self.isActive),
                    });
                },
            );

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
                title="APX Logistics | Book Smarter. Move Faster."
                description={`Experience a smarter way to manage container yard transactions. Reserve your schedule, pay online, and get automatically queued\u2014all in one seamless digital process designed to save time and keep your business moving.`}
            />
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
                            get automatically queued&mdash;all in one seamless
                            digital process designed to save time and keep your
                            business moving.
                        </p>
                        <div className="apx-hero-actions" data-hero-reveal>
                            <Link
                                href="/login"
                                className="button button-primary"
                            >
                                <CalendarDays size={17} />
                                Book Now
                                <ArrowRight size={16} />
                            </Link>
                            <a
                                href="#how-it-works"
                                className="button button-outline-light"
                            >
                                How It Works
                                <ArrowDown size={16} />
                            </a>
                        </div>
                    </div>
                    <div className="apx-hero-bottom">
                        <a className="apx-scroll-cue" href="#about">
                            <span className="apx-scroll-cue-icon">
                                <ArrowDown size={16} aria-hidden="true" />
                            </span>
                            <span>Scroll to explore</span>
                        </a>
                        <ol
                            className="apx-hero-journey"
                            aria-label="APX yard services"
                        >
                            {[
                                {
                                    icon: Container,
                                    title: 'Container Returns',
                                    detail: 'Reserve your return timeslot',
                                },
                                {
                                    icon: Truck,
                                    title: 'Container Withdrawals',
                                    detail: 'Plan your pickup online',
                                },
                                {
                                    icon: Warehouse,
                                    title: 'Yard Safekeeping',
                                    detail: 'Coordinate secure yard storage',
                                },
                            ].map(({ icon: Icon, title, detail }) => (
                                <li
                                    className="apx-hero-journey-step"
                                    key={title}
                                    data-hero-reveal
                                >
                                    <Icon size={19} aria-hidden="true" />
                                    <span>
                                        <strong>{title}</strong>
                                        <small>{detail}</small>
                                    </span>
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>

                <section
                    className="apx-about"
                    id="about"
                    aria-labelledby="about-title"
                >
                    <div className="apx-about-art" aria-hidden="true">
                        <div className="apx-about-photo">
                            <img
                                src={landingAssets.about}
                                alt=""
                                loading="lazy"
                                width="970"
                                height="406"
                            />
                        </div>
                        <img
                            className="apx-about-detail"
                            src={landingAssets.aboutDetail}
                            alt=""
                            loading="lazy"
                            width="970"
                            height="406"
                        />
                        <span className="apx-about-geometry" />
                    </div>
                    <div className="apx-about-copy">
                        <SectionLabel>ABOUT APX</SectionLabel>
                        <h2 id="about-title" data-reveal>
                            Transforming Yard Transactions into a Connected,
                            Digital Experience.
                        </h2>
                        <p data-reveal>
                            APX Systems Logistics brings together booking,
                            payment, queueing, and yard operations in one
                            streamlined process—helping you move containers with
                            more speed, control, and confidence.
                        </p>
                        <ul className="apx-proof-list" data-reveal>
                            {[
                                'Organized yard transactions',
        'Digital and convenient processes',
                                'Built for efficiency and reliability',
                            ].map((item) => (
                                <li key={item}>
                                    <CheckCircle2 size={17} />
                                    {item}
                                </li>
                            ))}
                        </ul>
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
                                Every Container Move Starts Here.
                            </h2>
                            <p>
                                Book the yard activity you need, then coordinate
                                arrivals and handling through a clearer
                                operating process.
                            </p>
                        </div>
                        <div className="apx-service-grid">
                            {services.map(
                                ({ title, text, image, icon: Icon }) => (
                                    <Link
                                        href="/login"
                                        className="apx-service-card"
                                        key={title}
                                    >
                                        <img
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
                                            <ArrowRight size={17} />
                                        </span>
                                        <span className="apx-service-description">
                                            {text}
                                        </span>
                                    </Link>
                                ),
                            )}
                        </div>
                    </div>
                </section>

                <section
                    className="apx-process"
                    id="how-it-works"
                    aria-labelledby="process-title"
                >
                    <div className="apx-process-intro">
                        <SectionLabel light>HOW IT WORKS</SectionLabel>
                        <h2 id="process-title">
                            From Booking to Yard Completion.
                        </h2>
                        <p>
                            A simple, connected flow that keeps your container
                            transactions organized and on schedule.
                        </p>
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
                                <span className="apx-step-number">
                                    0{index + 1}
                                </span>
                                <h3>{title}</h3>
                                <p>{text}</p>
                            </article>
                        ))}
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
                            alt="APX yard team member coordinating a container move"
                            loading="lazy"
                            width="700"
                            height="430"
                        />
                    </div>
                    <div className="apx-benefit-heading">
                        <SectionLabel>WHY SCHEDULE AHEAD</SectionLabel>
                        <h2 id="benefits-title" data-reveal>
                            Better Timing Keeps Business Moving.
                        </h2>
                        <p data-reveal>
                            A shared schedule helps reduce waiting, improve
                            coordination, and give you a smoother, more reliable
                            yard experience.
                        </p>
                    </div>
                    <div className="apx-benefit-list">
                        {benefits.map(([title, text], index) => (
                            <article className="apx-benefit-row" key={title}>
                                <span>0{index + 1}</span>
                                <div>
                                    <h3>{title}</h3>
                                    <p>{text}</p>
                                </div>
                                <ArrowRight size={17} />
                            </article>
                        ))}
                    </div>
                </section>

                <section
                    className="apx-features"
                    id="features"
                    aria-labelledby="features-title"
                >
                    <div className="apx-feature-intro">
                        <SectionLabel>THE OPERATIONAL TOOLKIT</SectionLabel>
                        <h2 id="features-title" data-reveal>
                            Connected Tools for Real Yard Work.
                        </h2>
                        <p data-reveal>
                            Everything you need to book, pay, queue, track, and
                            complete yard transactions—all in one organized
                            system.
                        </p>
                        <a href="#operations" className="apx-text-link">
                            Explore the workflow <ArrowRight size={16} />
                        </a>
                    </div>
                    <div className="apx-device-photo">
                        <img
                            src={landingAssets.platform}
                            alt="Screenshot of the APX booking form and scheduling workflow"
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
                    <div className="apx-operations-copy container">
                        <div data-reveal>
                            <SectionLabel light>
                                OPERATIONS, CONNECTED
                            </SectionLabel>
                            <h2 id="operations-title">
                                One Connected Journey.
                                <br />
                                <em>From Booking to Completion.</em>
                            </h2>
                            <p>
                                Booking, payment, queueing, and yard operations
                                work together to give you a clearer, faster, and
                                more reliable container transaction.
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
                            Plan your container yard activity with APX Systems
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
        </PublicLayout>
    );
}
