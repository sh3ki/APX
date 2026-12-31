import {
    ArrowRight,
    CalendarCheck,
    ClipboardList,
    SearchCheck,
    Warehouse,
} from 'lucide-react';
import { Link } from '@inertiajs/react';
import SectionLabel from '@/components/shared/SectionLabel';

const steps = [
    {
        title: 'Submit a Request',
        text: 'Share your service, container and contact details.',
        icon: ClipboardList,
    },
    {
        title: 'Request Review',
        text: 'The operations team reviews your requirements.',
        icon: SearchCheck,
    },
    {
        title: 'Booking Confirmation',
        text: 'Receive confirmation once your request is arranged.',
        icon: CalendarCheck,
    },
    {
        title: 'Yard Coordination',
        text: 'The team coordinates the agreed operation.',
        icon: Warehouse,
    },
];

export default function BookingWorkflow({
    heading = 'A Simpler Way to Schedule Your Next Move.',
    compact = false,
}: {
    heading?: string;
    compact?: boolean;
}) {
    return (
        <section
            className={`workflow-section${compact ? ' workflow-compact' : ''}`}
        >
            <div className="workflow-layout container">
                <div className="workflow-heading">
                    <SectionLabel>03 / BOOKING</SectionLabel>
                    <h2>{heading}</h2>
                    <p>
                        Start with a request. CARGOSPACE will review the details and
                        coordinate the next steps with you.
                    </p>
                </div>
                <div className="workflow-steps">
                    {steps.map(({ title, text, icon: Icon }, index) => (
                        <div className="workflow-step" key={title}>
                            <Icon
                                className="workflow-icon"
                                aria-hidden="true"
                                strokeWidth={1.7}
                            />
                            <span className="step-number">0{index + 1}</span>
                            <h3>{title}</h3>
                            <p>{text}</p>
                            {index < 3 && (
                                <ArrowRight
                                    className="workflow-arrow"
                                    aria-hidden="true"
                                />
                            )}
                        </div>
                    ))}
                </div>
                <div className="workflow-action">
                    <Link href="/login" className="button button-primary">
                        <CalendarCheck size={17} /> Book Now
                    </Link>
                </div>
            </div>
        </section>
    );
}
