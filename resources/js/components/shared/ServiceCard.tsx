import { ArrowRight, CalendarDays } from 'lucide-react';
import { Link } from '@inertiajs/react';
import type { Service } from '@/types/apx';
import ServiceIcon from '@/components/shared/ServiceIcon';

export default function ServiceCard({ service }: { service: Service }) {
    return (
        <article className="service-card" id={service.slug}>
            <Link
                href={`/services#${service.slug}`}
                className="service-card-image"
                aria-label={`${service.name} service details`}
            >
                <img
                    src={`/${service.image_path || 'images/home/about-yard.webp'}`}
                    alt={`${service.name} in a container yard`}
                    loading="lazy"
                    width="540"
                    height="270"
                />
            </Link>
            <div className="service-card-body">
                <div className="service-card-title">
                    <span className="service-icon">
                        <ServiceIcon name={service.icon} />
                    </span>
                    <h3>{service.name}</h3>
                </div>
                <p>{service.short_description}</p>
                <div className="service-card-links">
                    <Link
                        href={`/services#${service.slug}`}
                        className="text-link"
                    >
                        Learn More <ArrowRight size={16} />
                    </Link>
                    <Link
                        href={`/booking?service=${encodeURIComponent(service.slug)}`}
                        className="service-book"
                        aria-label={`Book ${service.name}`}
                    >
                        <CalendarDays size={14} />
                        Book this service
                    </Link>
                </div>
            </div>
        </article>
    );
}
