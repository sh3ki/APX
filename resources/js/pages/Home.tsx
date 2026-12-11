import { Link } from '@inertiajs/react';
import {
    ArrowDown,
    ArrowRight,
    ArrowUpRight,
    CalendarClock,
    CalendarDays,
    Check,
    ClipboardCheck,
    Container,
    Gauge,
    MapPin,
    QrCode,
    ShieldCheck,
    Truck,
    Warehouse,
} from 'lucide-react';
import { useEffect } from 'react';
import { useReducedMotion } from 'motion/react';
import PublicLayout from '@/components/layout/PublicLayout';
import SectionLabel from '@/components/shared/SectionLabel';
import Seo from '@/components/shared/Seo';
import type { Company } from '@/types/apx';

const benefits = [
    {
        number: '01',
        icon: CalendarClock,
        title: 'Plan the arrival before the truck rolls',
        body: 'Choose a yard and an available time window in advance. A confirmed schedule gives dispatchers, drivers, and the yard team a shared plan for the move.',
        tag: 'ADVANCE SCHEDULING',
    },
    {
        number: '02',
        icon: Gauge,
        title: 'Keep arrivals moving in a better rhythm',
        body: 'Automated queueing helps organize arrivals around booked slots, easing the pressure that builds when too many trucks reach the gate together.',
        tag: 'AUTOMATED QUEUEING',
    },
    {
        number: '03',
        icon: ClipboardCheck,
        title: 'Give every move a clearer record',
        body: 'Booking details and status updates create a useful operational trail, so teams can check the plan and follow the container through the process.',
        tag: 'OPERATIONAL VISIBILITY',
    },
];

const yardServices = [
    {
        title: 'Empty container returns',
        description: 'Reserve an arrival window and coordinate the return at the selected yard.',
        image: '/images/services/yard-operations.webp',
        icon: Container,
    },
    {
        title: 'Empty container withdrawals',
        description: 'Plan container collection and truck activity with the yard team.',
        image: '/images/services/container-handling.webp',
        icon: Truck,
    },
    {
        title: 'Container safekeeping',
        description: 'Coordinate yard storage as part of the container’s movement plan.',
        image: '/images/services/yard-lanes.webp',
        icon: Warehouse,
    },
];

const features = [
    {
        number: '01',
        icon: CalendarDays,
        title: 'Schedule by yard and time',
        body: 'Organize container movements around a selected yard and available schedule. Each booking starts with the details operations need to prepare.',
        detail: 'YARD + SLOT + MOVE',
    },
    {
        number: '02',
        icon: Gauge,
        title: 'Automated queue coordination',
        body: 'Bring booked arrivals into a more orderly queue flow. Scheduling helps spread truck activity and supports smoother gate and yard coordination.',
        detail: 'ARRIVAL FLOW',
    },
    {
        number: '03',
        icon: QrCode,
        title: 'Digital booking presentation',
        body: 'Present booking information digitally at the yard, with a scannable reference that helps teams identify the planned transaction faster.',
        detail: 'BOOKING REFERENCE',
    },
    {
        number: '04',
        icon: ClipboardCheck,
        title: 'Systemized yard operations',
        body: 'Connect the booking to the work that follows: verify the move, coordinate the truck, record the transaction, and keep its status visible to the right people.',
        detail: 'ONE CONNECTED PROCESS',
    },
    {
        number: '05',
        icon: MapPin,
        title: 'A traceable movement record',
        body: 'Keep key booking and movement details together to support follow-up, status checks, and clearer handoffs between logistics partners and yard teams.',
        detail: 'STATUS + HISTORY',
    },
    {
        number: '06',
        icon: ShieldCheck,
        title: 'Support for safekeeping',
        body: 'Coordinate container safekeeping alongside yard movements, giving storage requirements a place in the same organized operations conversation.',
        detail: 'YARD STORAGE',
    },
];

const steps = [
    ['01', 'Select the move', 'Choose a container yard and the operation you need.'],
    ['02', 'Reserve a schedule', 'Review available time windows and plan the truck arrival.'],
    ['03', 'Present the booking', 'Bring the booking reference to the yard for verification.'],
    ['04', 'Complete the yard activity', 'The team records and coordinates the container movement.'],
];

export default function Home({ company }: { company: Company }) {
    const reduceMotion = useReducedMotion();

    useEffect(() => {
        const elements = document.querySelectorAll<HTMLElement>('[data-reveal]');
        if (reduceMotion || !('IntersectionObserver' in window)) {
            elements.forEach((element) => element.classList.add('is-visible'));
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.16, rootMargin: '0px 0px -36px 0px' },
        );
        elements.forEach((element) => observer.observe(element));
        return () => observer.disconnect();
    }, [reduceMotion]);

    return (
        <PublicLayout active="home" company={company}>
            <Seo
                title="APX Logistics | Book the Move. Shape the Flow."
                description="Schedule container returns, withdrawals, and safekeeping with coordinated yard operations, automated queueing, and digital booking visibility from APX Systems Logistics."
            />
            <section className="home-hero booking-hero">
                <div className="hero-fallback" aria-hidden="true" />
                <div className="home-hero-shade" aria-hidden="true" />
                <div className="home-hero-content container">
                    <SectionLabel light>
                        CONTAINER YARD BOOKING &amp; OPERATIONS
                    </SectionLabel>
                    <h1>
                        Book the move.
                        <br />
                        Shape the flow.
                    </h1>
                    <p className="hero-subhead">
                        A clearer schedule for every container.
                    </p>
                    <p className="hero-description">
                        Plan empty container returns and withdrawals, coordinate
                        truck arrivals, and arrange safekeeping through a more
                        organized yard process.
                    </p>
                    <div className="hero-actions">
                        <Link href="/login" className="button button-primary">
                            <CalendarDays size={17} /> Book Now
                        </Link>
                        <a href="#about" className="button button-outline-light">
                            Explore the process <ArrowDown size={16} />
                        </a>
                    </div>
                </div>
                <div className="hero-scroll-cue" aria-hidden="true">
                    SCROLL TO EXPLORE <span />
                </div>
            </section>

            <div className="capabilities booking-capabilities">
                <div className="capabilities-inner container">
                    {[
                        ['Empty Returns', Container],
                        ['Container Withdrawal', Truck],
                        ['Automated Queueing', Gauge],
                        ['Safekeeping', Warehouse],
                    ].map(([label, Icon]) => (
                        <div className="capability" key={label as string}>
                            <Icon size={29} strokeWidth={1.8} aria-hidden="true" />
                            <strong>{label as string}</strong>
                        </div>
                    ))}
                </div>
            </div>

            <section className="section booking-about" id="about">
                <div className="editorial-split container">
                    <div className="editorial-image angular-image about-booking-image" data-reveal="left">
                        <img
                            src="/images/home/about-yard.webp"
                            alt="Organized container yard lanes prepared for truck and container movements"
                            loading="lazy"
                            width="970"
                            height="406"
                        />
                        <div className="image-coordinate" aria-hidden="true">
                            <span>YARD OPERATIONS</span>
                            <i />
                            <span>BUILT AROUND THE BOOKING</span>
                        </div>
                        <span aria-hidden="true" />
                    </div>
                    <div className="editorial-copy" data-reveal="right">
                        <SectionLabel>01 / THE BOOKING-LED YARD</SectionLabel>
                        <h2>One schedule. A more connected yard move.</h2>
                        <p>
                            A container move involves more than a truck arriving at a
                            gate. It takes a workable time, clear movement details,
                            and coordination between the people preparing and
                            receiving the container.
                        </p>
                        <p>
                            APX brings those steps into a booking-led process for
                            returning empty containers, withdrawing empties, and
                            coordinating safekeeping within container yards.
                        </p>
                        <div className="about-service-list">
                            {[
                                'Return empty containers',
                                'Withdraw empty containers',
                                'Arrange container safekeeping',
                            ].map((item) => (
                                <div key={item}>
                                    <Check size={16} aria-hidden="true" /> {item}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="flow-strip" aria-label="Booking process overview">
                <div className="container flow-strip-inner" data-reveal="up">
                    <span className="flow-strip-label">A MOVE, MADE CLEARER</span>
                    <div><b>BOOK</b><i /></div>
                    <div><b>QUEUE</b><i /></div>
                    <div><b>VERIFY</b><i /></div>
                    <div><b>MOVE</b></div>
                    <p>One connected path from planned arrival to yard activity.</p>
                </div>
            </section>

            <section className="section yard-services-section">
                <div className="container">
                    <div className="section-heading-row" data-reveal="up">
                        <div>
                            <SectionLabel>YARD SERVICES / THE MOVES WE COORDINATE</SectionLabel>
                            <h2>One yard partner for the container’s next step.</h2>
                        </div>
                        <p className="section-heading-note">
                            Book the yard activity you need, then coordinate
                            arrivals and handling through a clearer operating
                            process.
                        </p>
                    </div>
                    <div className="yard-service-grid">
                        {yardServices.map(({ title, description, image, icon: Icon }, index) => (
                            <article className="yard-service-card" key={title} data-reveal="up" data-reveal-delay={index + 1}>
                                <img src={image} alt="" loading="lazy" />
                                <div className="yard-service-shade" aria-hidden="true" />
                                <div className="yard-service-copy">
                                    <span className="yard-service-icon"><Icon size={23} strokeWidth={1.7} aria-hidden="true" /></span>
                                    <h3>{title}</h3>
                                    <p>{description}</p>
                                </div>
                                <span className="yard-service-index">0{index + 1} / APX YARD OPERATIONS</span>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section benefit-section" id="benefits">
                <div className="container">
                    <div className="section-heading-row benefit-heading" data-reveal="up">
                        <div>
                            <SectionLabel>02 / WHY SCHEDULE AHEAD</SectionLabel>
                            <h2>Better timing changes the pace of the yard.</h2>
                        </div>
                        <p className="section-heading-note">
                            A shared schedule helps logistics partners prepare,
                            helps the yard anticipate demand, and gives truck
                            arrivals a more deliberate rhythm.
                        </p>
                    </div>
                    <div className="benefit-grid">
                        {benefits.map(({ number, icon: Icon, title, body, tag }, index) => (
                            <article
                                className="benefit-card"
                                key={number}
                                data-reveal="up"
                                data-reveal-delay={index + 1}
                            >
                                <div className="benefit-card-top">
                                    <span>{number}</span>
                                    <Icon size={25} strokeWidth={1.65} aria-hidden="true" />
                                </div>
                                <span className="benefit-tag">{tag}</span>
                                <h3>{title}</h3>
                                <p>{body}</p>
                                <div className="benefit-rule" aria-hidden="true" />
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="workflow-section booking-process">
                <div className="workflow-layout container">
                    <div className="workflow-heading" data-reveal="left">
                        <SectionLabel>THE BOOKING JOURNEY</SectionLabel>
                        <h2>From a planned slot to a completed move.</h2>
                        <p>
                            Booking captures the plan up front, then gives each
                            next step a clear place in the yard workflow.
                        </p>
                    </div>
                    <div className="booking-timeline">
                        {steps.map(([number, title, text], index) => (
                            <article className="timeline-step" key={number} data-reveal="up" data-reveal-delay={index + 1}>
                                <div className="timeline-marker"><span>{number}</span></div>
                                <div>
                                    <h3>{title}</h3>
                                    <p>{text}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                    <div className="workflow-action process-action" data-reveal="right">
                        <div className="process-note">
                            <CalendarClock size={24} aria-hidden="true" />
                            <span>PLAN BEFORE<br />ARRIVAL</span>
                        </div>
                        <Link href="/login" className="button button-primary">
                            <CalendarDays size={17} /> Book Now
                        </Link>
                    </div>
                </div>
            </section>

            <section
                className="operations-showcase feature-showcase"
                style={{
                    backgroundImage:
                        'linear-gradient(90deg,rgba(7,31,58,.96) 0%,rgba(7,31,58,.82) 46%,rgba(7,31,58,.12) 100%),url("/images/services/services-hero.webp")',
                }}
            >
                <div className="operations-content container" data-reveal="left">
                    <SectionLabel light>OPERATIONS, CONNECTED</SectionLabel>
                    <h2>Less guesswork at the gate. More clarity across the move.</h2>
                    <p>
                        Booking information, queue coordination, and yard
                        activity work together to give every participant a
                        clearer view of what is expected next.
                    </p>
                    <div className="showcase-signals">
                        <span><i /> SCHEDULED ARRIVAL</span>
                        <span><i /> VERIFIED BOOKING</span>
                        <span><i /> RECORDED MOVEMENT</span>
                    </div>
                </div>
                <div className="showcase-index" aria-hidden="true">APX / YARD FLOW / 01</div>
            </section>

            <section className="section features-section" id="features">
                <div className="container">
                    <div className="section-heading-row features-heading" data-reveal="up">
                        <div>
                            <SectionLabel>03 / THE OPERATIONAL TOOLKIT</SectionLabel>
                            <h2>Connected tools for real yard work.</h2>
                        </div>
                        <p className="section-heading-note">
                            Practical features support the whole movement—from
                            booking a slot to managing queue flow, verification,
                            visibility, and container care.
                        </p>
                    </div>
                    <div className="feature-grid">
                        {features.map(({ number, icon: Icon, title, body, detail }, index) => (
                            <article
                                className="platform-feature"
                                key={number}
                                data-reveal="up"
                                data-reveal-delay={(index % 3) + 1}
                            >
                                <div className="platform-feature-head">
                                    <div className="platform-feature-icon"><Icon size={23} strokeWidth={1.7} aria-hidden="true" /></div>
                                    <span>{number}</span>
                                </div>
                                <h3>{title}</h3>
                                <p>{body}</p>
                                <div className="platform-feature-foot">
                                    <span>{detail}</span><ArrowUpRight size={16} aria-hidden="true" />
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section operations-principles">
                <div className="approach-layout container">
                    <div className="approach-lead" data-reveal="left">
                        <SectionLabel>THE APX OPERATING PRINCIPLE</SectionLabel>
                        <h2>Order is built into every handoff.</h2>
                        <p>
                            The booking is the starting point. Clear information
                            and a systemized process help each team act on the
                            same plan as the container moves through the yard.
                        </p>
                        <img
                            src="/images/home/approach-containers.webp"
                            alt="Container stacks arranged in an orderly yard"
                            loading="lazy"
                            width="390"
                            height="280"
                        />
                    </div>
                    <div className="approach-rows">
                        {[
                            ['01', 'One plan to work from', 'Booking details give the driver and yard team a consistent reference.'],
                            ['02', 'A queue with context', 'Scheduled arrivals help operations prepare around expected demand.'],
                            ['03', 'A record that follows through', 'Status and transaction details support better follow-up and handoffs.'],
                            ['04', 'Care beyond the gate', 'Return, withdrawal, and safekeeping needs fit within the yard service picture.'],
                        ].map(([number, title, text], index) => (
                            <div className="approach-row" key={number} data-reveal="right" data-reveal-delay={index + 1}>
                                <span>{number}</span><h3>{title}</h3><p>{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section
                className="final-cta booking-final-cta"
                style={{
                    backgroundImage:
                        'linear-gradient(90deg,#064aaf 0%,rgba(5,65,151,.97) 54%,rgba(9,43,83,.48) 100%),url("/images/booking/booking-support.webp")',
                }}
            >
                <div className="final-cta-inner container" data-reveal="up">
                    <div>
                        <SectionLabel light>MAKE THE NEXT MOVE COUNT</SectionLabel>
                        <h2>Start with a schedule that works.</h2>
                    </div>
                    <p>
                        Plan your container yard activity with APX Systems
                        Logistics and give your operation a clearer starting
                        point.
                    </p>
                    <div className="final-cta-actions">
                        <Link href="/login" className="button button-white">
                            <CalendarDays size={17} /> Book Now <ArrowRight size={16} />
                        </Link>
                    </div>
                    <Container className="cta-geometry" aria-hidden="true" />
                </div>
            </section>
        </PublicLayout>
    );
}
