import { Link } from '@inertiajs/react';
import { ArrowRight, CalendarDays } from 'lucide-react';
import SectionLabel from '@/components/shared/SectionLabel';

export default function FinalCTA({
    heading = 'Ready for Your Next Move?',
    image = '/images/home/operations-sunset.webp',
}: {
    heading?: string;
    image?: string;
}) {
    return (
        <section
            className="final-cta"
            style={{
                backgroundImage: `linear-gradient(90deg,#064aaf 0%,rgba(5,65,151,.97) 54%,rgba(9,43,83,.40) 100%),url("${image}")`,
            }}
        >
            <div className="final-cta-inner container">
                <div>
                    <SectionLabel light>LET'S MOVE FORWARD</SectionLabel>
                    <h2>{heading}</h2>
                </div>
                <p>
                    Talk with CARGOSPACE about container yard operations and logistics
                    coordination for your next move.
                </p>
                <div className="final-cta-actions">
                    <Link href="/login" className="button button-white">
                        <CalendarDays size={17} />
                        Book Now
                        <ArrowRight size={16} />
                    </Link>
                </div>
                <ArrowRight className="cta-geometry" aria-hidden="true" />
            </div>
        </section>
    );
}
