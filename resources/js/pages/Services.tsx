import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    CalendarCheck,
    CheckCircle2,
    ClipboardList,
    Truck,
} from 'lucide-react';
import PublicLayout from '@/components/layout/PublicLayout';
import PageHero from '@/components/shared/PageHero';
import SectionLabel from '@/components/shared/SectionLabel';
import Capabilities from '@/components/shared/Capabilities';
import ServiceCard from '@/components/shared/ServiceCard';
import FinalCTA from '@/components/shared/FinalCTA';
import Seo from '@/components/shared/Seo';
import type { Company, Service } from '@/types/apx';

const steps = [
    [
        '01',
        'Submit a Request',
        'Tell us about your service requirements.',
        ClipboardList,
    ],
    [
        '02',
        'Plan & Coordinate',
        'Review the details and arrange the requested operation.',
        CalendarCheck,
    ],
    [
        '03',
        'Execute Operations',
        'Coordinate container, truck and yard activity.',
        Truck,
    ],
    [
        '04',
        'Completion & Update',
        'Share an operational update after coordination.',
        CheckCircle2,
    ],
] as const;

export default function Services({
    services,
    company,
}: {
    services: Service[];
    company: Company;
}) {
    return (
        <PublicLayout active="services" company={company}>
            <Seo
                title="Container Yard & Logistics Services | CARGOSPACE"
                description="Explore container yard operations, container handling, truck coordination and logistics support from CARGOSPACE BOOKING."
            />
            <PageHero
                image="/images/services/services-hero.webp"
                label="OUR SERVICES"
                title={
                    <>
                        Comprehensive
                        <br className="desktop-only" /> Logistics &amp;
                        <br className="desktop-only" /> Yard Services.
                    </>
                }
                description="Container yard operations, container handling, truck coordination and logistics support—built to keep your cargo moving efficiently."
                secondary="Explore Our Services"
            />
            <Capabilities />

            <section className="section services-intro">
                <div className="editorial-split container">
                    <div className="editorial-image angular-image">
                        <img
                            src="/images/services/yard-lanes.webp"
                            alt="Organized lanes in a shipping container yard"
                            width="890"
                            height="370"
                            loading="lazy"
                        />
                        <span aria-hidden="true" />
                    </div>
                    <div className="editorial-copy">
                        <SectionLabel>01 / OUR SERVICES</SectionLabel>
                        <h2>End-to-End Container &amp; Logistics Services.</h2>
                        <p>
                            CARGOSPACE BOOKING delivers coordinated support
                            for container yard operations, container handling,
                            truck coordination and related logistics
                            requirements.
                        </p>
                        <p>
                            Every request is reviewed against its requirements
                            so that yard activities and movement can be
                            organized clearly.
                        </p>
                        <Link href="#core-services" className="text-link">
                            Get a Service Overview <ArrowRight size={17} />
                        </Link>
                    </div>
                </div>
            </section>

            <section className="section service-catalog" id="core-services">
                <div className="container">
                    <div className="catalog-heading">
                        <SectionLabel>02 / OUR CORE SERVICES</SectionLabel>
                        <h2>
                            Logistics Solutions for Every Stage of Cargo
                            Movement.
                        </h2>
                    </div>
                    <div className="service-card-grid">
                        {services.map((service) => (
                            <ServiceCard service={service} key={service.id} />
                        ))}
                    </div>
                </div>
            </section>

            <section className="section service-process">
                <div className="process-layout container">
                    <div className="process-intro">
                        <SectionLabel>03 / OUR PROCESS</SectionLabel>
                        <h2>A Simple Service Workflow.</h2>
                        <p>
                            From request to completion, we work to make
                            container logistics straightforward, coordinated and
                            reliable.
                        </p>
                    </div>
                    <div className="process-steps">
                        {steps.map(([number, title, text, Icon]) => (
                            <article key={number}>
                                <Icon
                                    className="process-icon"
                                    size={32}
                                    strokeWidth={1.7}
                                />
                                <span>{number}</span>
                                <h3>{title}</h3>
                                <p>{text}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
            <FinalCTA
                heading="Book Your Logistics Service Today."
                image="/images/booking/booking-support.webp"
            />
        </PublicLayout>
    );
}
