import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    Check,
    Container,
    Eye,
    Layers3,
    Target,
} from 'lucide-react';
import PublicLayout from '@/components/layout/PublicLayout';
import PageHero from '@/components/shared/PageHero';
import SectionLabel from '@/components/shared/SectionLabel';
import ServiceIcon from '@/components/shared/ServiceIcon';
import FinalCTA from '@/components/shared/FinalCTA';
import Seo from '@/components/shared/Seo';
import type { Company, Service } from '@/types/apx';

const strengths = [
    [
        'Container Handling',
        'Safe and organized loading, unloading and movement.',
        'container',
    ],
    [
        'Yard Operations',
        'Planned positioning, storage and movement within the yard.',
        'warehouse',
    ],
    [
        'Truck Coordination',
        'Coordinated arrivals, departures and loading operations.',
        'truck',
    ],
    [
        'Logistics Support',
        'Practical support for container-related logistics needs.',
        'box',
    ],
    [
        'Operational Precision',
        'Accurate, well-planned yard and logistics activity.',
        'arrows',
    ],
    [
        'Safety-Conscious Coordination',
        'A careful approach to handling and truck movements.',
        'container',
    ],
];

export default function About({
    services = [],
    company,
}: {
    services?: Service[];
    company: Company;
}) {
    return (
        <PublicLayout active="about" company={company}>
            <Seo
                title="About APX Systems Logistics"
                description="Learn about APX Systems Logistics and its organized approach to container yard operations and logistics coordination."
            />
            <PageHero
                image="/images/services/services-hero.webp"
                label="ABOUT APX SYSTEMS LOGISTICS"
                title={
                    <>
                        Driven by Organized
                        <br className="desktop-only" /> Operations and
                        <br className="desktop-only" /> Reliable Logistics.
                    </>
                }
                description="APX Systems Logistics supports efficient container yard operations, coordinated handling and dependable logistics support."
                secondary="Explore Our Services"
            />

            <section className="section about-story">
                <div className="editorial-split container">
                    <div className="editorial-image angular-image">
                        <img
                            src="/images/about/company-story-yard.webp"
                            alt="Container yard roadway lined with stacked cargo containers"
                            width="928"
                            height="402"
                            loading="lazy"
                        />
                        <span aria-hidden="true" />
                    </div>
                    <div className="editorial-copy">
                        <SectionLabel>01 / OUR STORY</SectionLabel>
                        <h2>Our Story</h2>
                        <p>
                            APX Systems Logistics is focused on practical
                            container yard and logistics support. Our work
                            brings together organized operations, container
                            handling and truck coordination to support the
                            movement of cargo.
                        </p>
                        <p>
                            We do not publish unverified company history or
                            milestones. This page describes the operating
                            principles APX aims to bring to its work.
                        </p>
                        <Link href="/services" className="text-link">
                            Explore Our Services <ArrowRight size={17} />
                        </Link>
                    </div>
                </div>
            </section>

            <section className="mission-strip">
                <div className="container">
                    <div className="mission-grid">
                        <article>
                            <Target aria-hidden="true" />
                            <div>
                                <h2>Our Mission</h2>
                                <p>
                                    To deliver reliable, efficient and
                                    well-coordinated logistics solutions that
                                    keep cargo and operations moving.
                                </p>
                            </div>
                        </article>
                        <article>
                            <Eye aria-hidden="true" />
                            <div>
                                <h2>Our Vision</h2>
                                <p>
                                    To be a dependable logistics partner known
                                    for operational care, trusted service and
                                    long-term value.
                                </p>
                            </div>
                        </article>
                        <article>
                            <Layers3 aria-hidden="true" />
                            <div>
                                <h2>Our Values</h2>
                                <ul>
                                    <li>
                                        <Check />
                                        Reliability in every operation
                                    </li>
                                    <li>
                                        <Check />
                                        Safety as a core priority
                                    </li>
                                    <li>
                                        <Check />
                                        Collaboration and service
                                    </li>
                                </ul>
                            </div>
                        </article>
                    </div>
                    <p className="content-draft-note">
                        Mission and vision statements are proposed draft content
                        pending business review.
                    </p>
                </div>
            </section>

            <section className="section about-best">
                <div className="container">
                    <div className="section-heading-row">
                        <div>
                            <SectionLabel>02 / WHAT WE DO BEST</SectionLabel>
                            <h2>What We Do Best</h2>
                        </div>
                        <p className="section-heading-note">
                            We specialize in container handling, yard operations
                            and coordinated logistics services that support the
                            efficient movement of cargo.
                        </p>
                    </div>
                    <div className="about-services">
                        <div className="about-feature-image">
                            <img
                                src="/images/services/container-handling.webp"
                                alt="Container handling activity in an industrial yard"
                                loading="lazy"
                            />
                            <div className="about-image-tag">
                                <Container />
                                <span>Container yard operations</span>
                            </div>
                        </div>
                        <div className="about-service-list">
                            {services.slice(0, 3).map((service) => (
                                <Link
                                    href={`/services#${service.slug}`}
                                    key={service.id}
                                    className="about-service-row"
                                >
                                    <img
                                        src={`/${service.image_path}`}
                                        alt=""
                                        loading="lazy"
                                    />
                                    <div>
                                        <h3>{service.name}</h3>
                                        <p>{service.short_description}</p>
                                    </div>
                                    <ArrowRight />
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="section strengths-section">
                <div className="strengths-layout container">
                    <div className="strengths-intro">
                        <SectionLabel>
                            03 / OUR OPERATIONAL STRENGTHS
                        </SectionLabel>
                        <h2>Built for Operational Excellence.</h2>
                        <p>
                            A combination of organized processes, careful
                            coordination and practical logistics support.
                        </p>
                    </div>
                    <div className="strengths-grid">
                        {strengths.map(([title, text, icon]) => (
                            <article className="strength-item" key={title}>
                                <ServiceIcon name={icon} size={31} />
                                <h3>{title}</h3>
                                <p>{text}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section
                className="commitment-banner"
                style={{
                    backgroundImage:
                        'linear-gradient(90deg,rgba(7,36,67,.94) 0%,rgba(7,36,67,.66) 48%,rgba(7,36,67,.05) 100%),url("/images/services/services-hero.webp")',
                }}
            >
                <div className="commitment-copy container">
                    <SectionLabel light>OUR COMMITMENT</SectionLabel>
                    <h2>
                        A Trusted Logistics Partner
                        <br />
                        for Long-Term Growth.
                    </h2>
                    <p>
                        We are committed to organized operations, careful
                        handling and responsive support to help customers
                        coordinate container movement.
                    </p>
                    <Link
                        href="/services"
                        className="button button-outline-light"
                    >
                        Learn More About APX <ArrowRight size={17} />
                    </Link>
                </div>
            </section>
            <FinalCTA
                heading="Partner With APX Systems Logistics."
                image="/images/booking/booking-support.webp"
            />
        </PublicLayout>
    );
}
