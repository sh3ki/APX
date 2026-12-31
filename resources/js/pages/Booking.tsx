import { Link, useForm, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    CalendarDays,
    CheckCircle2,
    ClipboardList,
    Headphones,
    SearchCheck,
    Warehouse,
} from 'lucide-react';
import type { ChangeEvent, FormEvent, ReactNode } from 'react';
import PublicLayout from '@/components/layout/PublicLayout';
import PageHero from '@/components/shared/PageHero';
import SectionLabel from '@/components/shared/SectionLabel';
import FinalCTA from '@/components/shared/FinalCTA';
import SuccessNotice from '@/components/shared/SuccessNotice';
import Seo from '@/components/shared/Seo';
import type { Company, Service, SharedPageProps } from '@/types/apx';

type BookingData = {
    service_id: number | '';
    submission_key: string;
    operation_type: string;
    description: string;
    special_requirements: string;
    container_count: number;
    container_size: string;
    container_type: string;
    cargo_type: string;
    container_numbers: string[];
    origin_location: string;
    origin_address: string;
    destination_location: string;
    destination_address: string;
    truck_arrangement: string;
    truck_type: string;
    truck_count: number | '';
    haul_type: string;
    plate_number: string;
    hauler: string;
    driver_name: string;
    driver_contact_number: string;
    requested_date: string;
    preferred_time_window: string;
    estimated_duration: string;
    company_name: string;
    contact_person: string;
    email: string;
    phone: string;
    remarks: string;
    consent: boolean;
    website: string;
};

const steps = [
    ['01', 'Submit Request', ClipboardList],
    ['02', 'Request Review', SearchCheck],
    ['03', 'Booking Confirmation', CalendarDays],
    ['04', 'Yard Coordination', Warehouse],
] as const;

function Field({
    label,
    error,
    required,
    children,
    className = '',
}: {
    label: string;
    error?: string;
    required?: boolean;
    children: ReactNode;
    className?: string;
}) {
    return (
        <label className={`form-field ${className}`}>
            <span>
                {label}
                {required && <span className="required-mark"> *</span>}
            </span>
            {children}
            {error && (
                <span className="field-error" role="alert">
                    {error}
                </span>
            )}
        </label>
    );
}

function BookingSection({
    title,
    number,
    children,
}: {
    title: string;
    number: string;
    children: ReactNode;
}) {
    return (
        <fieldset className="booking-section">
            <legend>
                <span>{number}</span>
                {title}
            </legend>
            {children}
        </fieldset>
    );
}

export default function Booking({
    services,
    selectedService,
    company,
}: {
    services: Service[];
    selectedService?: number | null;
    company: Company;
}) {
    const page = usePage<SharedPageProps>();
    const success = page.props.flash?.bookingSuccess;
    const form = useForm<BookingData>({
        service_id: selectedService ?? '',
        submission_key: crypto.randomUUID(),
        operation_type: 'Yard handling',
        description: '',
        special_requirements: '',
        container_count: 1,
        container_size: '',
        container_type: '',
        cargo_type: '',
        container_numbers: [],
        origin_location: '',
        origin_address: '',
        destination_location: '',
        destination_address: '',
        truck_arrangement: 'apx',
        truck_type: '',
        truck_count: '',
        haul_type: '',
        plate_number: '',
        hauler: '',
        driver_name: '',
        driver_contact_number: '',
        requested_date: '',
        preferred_time_window: '',
        estimated_duration: '',
        company_name: '',
        contact_person: '',
        email: '',
        phone: '',
        remarks: '',
        consent: false,
        website: '',
    });
    const set =
        (field: keyof BookingData) =>
        (
            event: ChangeEvent<
                HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
            >,
        ) =>
            form.setData(
                field,
                (event.target instanceof HTMLInputElement &&
                event.target.type === 'checkbox'
                    ? event.target.checked
                    : event.target.value) as never,
            );
    const needsOrigin = ['Pickup', 'Delivery', 'Pickup and delivery'].includes(
        form.data.operation_type,
    );
    const needsDestination = ['Delivery', 'Pickup and delivery'].includes(
        form.data.operation_type,
    );
    const today = new Date();
    const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

    const submit = (event: FormEvent) => {
        event.preventDefault();
        form.post('/booking', { preserveScroll: true });
    };

    return (
        <PublicLayout active="booking" company={company}>
            <Seo
                title="Request a Logistics Service | CARGOSPACE"
                description="Submit a container yard or logistics service request for CARGOSPACE BOOKING to review."
            />
            <PageHero
                image="/images/booking/booking-hero.webp"
                label="BOOKING / SERVICE REQUEST"
                title={
                    <>
                        Request a<br className="desktop-only" /> Logistics
                        Service.
                    </>
                }
                description="Submit a booking request for container handling, yard operations, truck coordination and related logistics services. Our team will review and coordinate your request."
                primary="Start a Booking Request"
                primaryHref="#booking-form"
                secondary="Learn How It Works"
                secondaryHref="#booking-steps"
                id="booking-hero"
            />
            <div className="booking-steps-strip container" id="booking-steps">
                {steps.map(([number, label, Icon], index) => (
                    <div className="booking-step" key={number}>
                        <Icon aria-hidden="true" />
                        <span>{number}</span>
                        <strong>{label}</strong>
                        {index < 3 && (
                            <ArrowRight className="booking-step-arrow" />
                        )}
                    </div>
                ))}
            </div>

            <section className="section booking-form-area" id="booking-form">
                <div className="container">
                    <div className="booking-form-heading">
                        <div>
                            <SectionLabel>BOOKING</SectionLabel>
                            <h2>Service Request Form</h2>
                        </div>
                        <p>
                            Provide the details of your logistics requirement
                            below.
                            <br />
                            Our team will review your request and confirm the
                            next steps.
                        </p>
                    </div>
                    {success && (
                        <SuccessNotice title="Your request has been received.">
                            <p>
                                Reference: <strong>{success.reference}</strong>{' '}
                                · {success.service} · {success.status}
                            </p>
                            {success.requestedDate && (
                                <p>
                                    Requested date: {success.requestedDate}{' '}
                                    (subject to review and confirmation)
                                </p>
                            )}
                            <p>
                                CARGOSPACE will review your details and follow up using
                                the contact information you provided.
                            </p>
                        </SuccessNotice>
                    )}
                    <div className="booking-columns">
                        <form
                            className="booking-form"
                            onSubmit={submit}
                            noValidate
                        >
                            <BookingSection number="1." title="Service Details">
                                <div className="form-grid two">
                                    <Field
                                        label="Service Type"
                                        required
                                        error={form.errors.service_id}
                                    >
                                        <select
                                            value={form.data.service_id}
                                            onChange={(event) =>
                                                form.setData(
                                                    'service_id',
                                                    event.target.value
                                                        ? Number(
                                                              event.target
                                                                  .value,
                                                          )
                                                        : '',
                                                )
                                            }
                                        >
                                            <option value="">
                                                Select a service
                                            </option>
                                            {services.map((service) => (
                                                <option
                                                    value={service.id}
                                                    key={service.id}
                                                >
                                                    {service.name}
                                                </option>
                                            ))}
                                        </select>
                                    </Field>
                                    <Field
                                        label="Operation Type"
                                        required
                                        error={form.errors.operation_type}
                                    >
                                        <select
                                            value={form.data.operation_type}
                                            onChange={set('operation_type')}
                                        >
                                            <option>Yard handling</option>
                                            <option>Loading</option>
                                            <option>Unloading</option>
                                            <option>Storage</option>
                                            <option>Pickup</option>
                                            <option>Delivery</option>
                                            <option>Pickup and delivery</option>
                                        </select>
                                    </Field>
                                </div>
                                <Field
                                    label="Service Description"
                                    error={form.errors.description}
                                >
                                    <textarea
                                        rows={2}
                                        maxLength={500}
                                        value={form.data.description}
                                        onChange={set('description')}
                                        placeholder="Describe the container or yard service you need."
                                    />
                                </Field>
                                <Field
                                    label="Special Requirements"
                                    error={form.errors.special_requirements}
                                >
                                    <textarea
                                        rows={2}
                                        maxLength={1000}
                                        value={form.data.special_requirements}
                                        onChange={set('special_requirements')}
                                        placeholder="Handling instructions or other details (optional)."
                                    />
                                </Field>
                            </BookingSection>
                            <BookingSection
                                number="2."
                                title="Container / Shipment Details"
                            >
                                <div className="form-grid four">
                                    <Field
                                        label="Number of Containers"
                                        required
                                        error={form.errors.container_count}
                                    >
                                        <input
                                            type="number"
                                            min="1"
                                            max="500"
                                            value={form.data.container_count}
                                            onChange={(e) =>
                                                form.setData(
                                                    'container_count',
                                                    Number(e.target.value),
                                                )
                                            }
                                        />
                                    </Field>
                                    <Field
                                        label="Container Size"
                                        error={form.errors.container_size}
                                    >
                                        <select
                                            value={form.data.container_size}
                                            onChange={set('container_size')}
                                        >
                                            <option value="">
                                                Select size
                                            </option>
                                            <option>20 ft</option>
                                            <option>40 ft</option>
                                            <option>45 ft</option>
                                            <option>Other</option>
                                        </select>
                                    </Field>
                                    <Field
                                        label="Container Type"
                                        error={form.errors.container_type}
                                    >
                                        <select
                                            value={form.data.container_type}
                                            onChange={set('container_type')}
                                        >
                                            <option value="">
                                                Select type
                                            </option>
                                            <option>Dry</option>
                                            <option>Refrigerated</option>
                                            <option>Open top</option>
                                            <option>Flat rack</option>
                                            <option>Other</option>
                                        </select>
                                    </Field>
                                    <Field
                                        label="Cargo Type"
                                        error={form.errors.cargo_type}
                                    >
                                        <input
                                            value={form.data.cargo_type}
                                            onChange={set('cargo_type')}
                                            placeholder="e.g., general cargo"
                                        />
                                    </Field>
                                </div>
                                <Field
                                    label="Container Number(s)"
                                    error={
                                        form.errors['container_numbers.0'] ||
                                        form.errors.container_numbers
                                    }
                                >
                                    <textarea
                                        rows={2}
                                        value={form.data.container_numbers.join(
                                            ', ',
                                        )}
                                        onChange={(event) =>
                                            form.setData(
                                                'container_numbers',
                                                event.target.value
                                                    .split(/[\n,]+/)
                                                    .map((value) =>
                                                        value
                                                            .replace(/\s/g, '')
                                                            .toUpperCase(),
                                                    )
                                                    .filter(Boolean),
                                            )
                                        }
                                        placeholder="Optional. Separate multiple numbers with commas. Leave blank if not yet known."
                                    />
                                    <small>
                                        Container numbers are checked against
                                        the ISO 6346 check digit.
                                    </small>
                                </Field>
                            </BookingSection>
                            <BookingSection
                                number="3."
                                title="Pickup / Delivery Information"
                            >
                                <div className="form-grid two">
                                    <Field
                                        label={`Pickup From (Origin)${needsOrigin ? '' : ' (if applicable)'}`}
                                        required={needsOrigin}
                                        error={form.errors.origin_location}
                                    >
                                        <input
                                            value={form.data.origin_location}
                                            onChange={set('origin_location')}
                                            placeholder="e.g., port, terminal or yard"
                                        />
                                    </Field>
                                    <Field
                                        label={`Deliver To (Destination)${needsDestination ? '' : ' (if applicable)'}`}
                                        required={needsDestination}
                                        error={form.errors.destination_location}
                                    >
                                        <input
                                            value={
                                                form.data.destination_location
                                            }
                                            onChange={set(
                                                'destination_location',
                                            )}
                                            placeholder="e.g., terminal, customer site or yard"
                                        />
                                    </Field>
                                    <Field
                                        label="Origin Address"
                                        error={form.errors.origin_address}
                                    >
                                        <textarea
                                            rows={2}
                                            value={form.data.origin_address}
                                            onChange={set('origin_address')}
                                            placeholder="Full address, if applicable"
                                        />
                                    </Field>
                                    <Field
                                        label="Destination Address"
                                        error={form.errors.destination_address}
                                    >
                                        <textarea
                                            rows={2}
                                            value={
                                                form.data.destination_address
                                            }
                                            onChange={set(
                                                'destination_address',
                                            )}
                                            placeholder="Full address, if applicable"
                                        />
                                    </Field>
                                </div>
                            </BookingSection>
                            <BookingSection
                                number="4."
                                title="Truck Coordination"
                            >
                                <div className="choice-row">
                                    <label>
                                        <input
                                            type="radio"
                                            checked={
                                                form.data.truck_arrangement ===
                                                'apx'
                                            }
                                            onChange={() =>
                                                form.setData(
                                                    'truck_arrangement',
                                                    'apx',
                                                )
                                            }
                                        />{' '}
                                        Request truck coordination from CARGOSPACE
                                    </label>
                                    <label>
                                        <input
                                            type="radio"
                                            checked={
                                                form.data.truck_arrangement ===
                                                'own'
                                            }
                                            onChange={() =>
                                                form.setData(
                                                    'truck_arrangement',
                                                    'own',
                                                )
                                            }
                                        />{' '}
                                        I will arrange my own truck(s)
                                    </label>
                                </div>
                                <div className="form-grid three">
                                    <Field label="Truck Type">
                                        <select
                                            value={form.data.truck_type}
                                            onChange={set('truck_type')}
                                        >
                                            <option value="">
                                                Select type
                                            </option>
                                            <option>Tractor and chassis</option>
                                            <option>Flatbed truck</option>
                                            <option>Other</option>
                                        </select>
                                    </Field>
                                    <Field label="Estimated Number of Trucks">
                                        <input
                                            type="number"
                                            min="1"
                                            value={form.data.truck_count}
                                            onChange={(e) =>
                                                form.setData(
                                                    'truck_count',
                                                    e.target.value
                                                        ? Number(e.target.value)
                                                        : '',
                                                )
                                            }
                                            placeholder="e.g., 1"
                                        />
                                    </Field>
                                    <Field label="Haul Type">
                                        <select
                                            value={form.data.haul_type}
                                            onChange={set('haul_type')}
                                        >
                                            <option value="">
                                                Select haul type
                                            </option>
                                            <option>Local</option>
                                            <option>Inter-city</option>
                                            <option>Yard transfer</option>
                                            <option>Other</option>
                                        </select>
                                    </Field>
                                </div>
                                {form.data.truck_arrangement === 'own' && (
                                    <div className="form-grid three conditional-fields">
                                        <Field label="Plate Number">
                                            <input
                                                value={form.data.plate_number}
                                                onChange={set('plate_number')}
                                            />
                                        </Field>
                                        <Field label="Hauler / Carrier">
                                            <input
                                                value={form.data.hauler}
                                                onChange={set('hauler')}
                                            />
                                        </Field>
                                        <Field label="Driver Name (optional)">
                                            <input
                                                value={form.data.driver_name}
                                                onChange={set('driver_name')}
                                            />
                                        </Field>
                                        <Field label="Driver Contact (optional)">
                                            <input
                                                value={
                                                    form.data
                                                        .driver_contact_number
                                                }
                                                onChange={set(
                                                    'driver_contact_number',
                                                )}
                                            />
                                        </Field>
                                    </div>
                                )}
                            </BookingSection>
                            <BookingSection number="5." title="Scheduling">
                                <div className="form-grid three">
                                    <Field
                                        label="Requested Service Date"
                                        error={form.errors.requested_date}
                                    >
                                        <input
                                            type="date"
                                            min={minDate}
                                            value={form.data.requested_date}
                                            onChange={set('requested_date')}
                                        />
                                    </Field>
                                    <Field label="Preferred Time Window">
                                        <select
                                            value={
                                                form.data.preferred_time_window
                                            }
                                            onChange={set(
                                                'preferred_time_window',
                                            )}
                                        >
                                            <option value="">
                                                Select time window
                                            </option>
                                            <option>
                                                Morning (8:00 AM–12:00 PM)
                                            </option>
                                            <option>
                                                Afternoon (12:00–5:00 PM)
                                            </option>
                                            <option>Flexible</option>
                                        </select>
                                    </Field>
                                    <Field label="Estimated Duration">
                                        <select
                                            value={form.data.estimated_duration}
                                            onChange={set('estimated_duration')}
                                        >
                                            <option value="">
                                                Select duration
                                            </option>
                                            <option>Under 2 hours</option>
                                            <option>2–4 hours</option>
                                            <option>Half day</option>
                                            <option>Full day</option>
                                            <option>To be discussed</option>
                                        </select>
                                    </Field>
                                </div>
                                <p className="field-note">
                                    <CalendarDays size={15} /> Requested
                                    schedules are subject to review and
                                    confirmation by CARGOSPACE.
                                </p>
                            </BookingSection>
                            <BookingSection
                                number="6."
                                title="Contact Information"
                            >
                                <div className="form-grid two">
                                    <Field
                                        label="Company Name"
                                        required
                                        error={form.errors.company_name}
                                    >
                                        <input
                                            autoComplete="organization"
                                            value={form.data.company_name}
                                            onChange={set('company_name')}
                                            placeholder="Your company"
                                        />
                                    </Field>
                                    <Field
                                        label="Contact Person"
                                        required
                                        error={form.errors.contact_person}
                                    >
                                        <input
                                            autoComplete="name"
                                            value={form.data.contact_person}
                                            onChange={set('contact_person')}
                                            placeholder="Full name"
                                        />
                                    </Field>
                                    <Field
                                        label="Email Address"
                                        required
                                        error={form.errors.email}
                                    >
                                        <input
                                            type="email"
                                            autoComplete="email"
                                            value={form.data.email}
                                            onChange={set('email')}
                                            placeholder="name@company.com"
                                        />
                                    </Field>
                                    <Field
                                        label="Phone Number"
                                        required
                                        error={form.errors.phone}
                                    >
                                        <input
                                            type="tel"
                                            autoComplete="tel"
                                            value={form.data.phone}
                                            onChange={set('phone')}
                                            placeholder="e.g., +63 9xx xxx xxxx"
                                        />
                                    </Field>
                                </div>
                                <Field
                                    label="Additional Remarks"
                                    error={form.errors.remarks}
                                >
                                    <textarea
                                        rows={2}
                                        value={form.data.remarks}
                                        onChange={set('remarks')}
                                        placeholder="Any further information you would like us to know."
                                    />
                                </Field>
                            </BookingSection>
                            <input
                                type="hidden"
                                name="submission_key"
                                value={form.data.submission_key}
                            />
                            <div className="honeypot" aria-hidden="true">
                                <input
                                    tabIndex={-1}
                                    autoComplete="off"
                                    value={form.data.website}
                                    onChange={set('website')}
                                />
                            </div>
                            <div className="form-submit-row">
                                <label className="consent-label">
                                    <input
                                        type="checkbox"
                                        checked={form.data.consent}
                                        onChange={set('consent')}
                                    />
                                    <span>
                                        I agree to the{' '}
                                        <Link href="/terms-of-use">
                                            Terms of Use
                                        </Link>{' '}
                                        and acknowledge the{' '}
                                        <Link href="/privacy-policy">
                                            Privacy Policy
                                        </Link>
                                        .
                                    </span>
                                </label>
                                {form.errors.consent && (
                                    <span className="field-error">
                                        {form.errors.consent}
                                    </span>
                                )}
                                <div className="form-buttons">
                                    <button
                                        className="button button-outline-blue"
                                        type="button"
                                        onClick={() => form.reset()}
                                    >
                                        Clear Form
                                    </button>
                                    <button
                                        className="button button-primary"
                                        disabled={form.processing}
                                    >
                                        <CalendarDays size={17} />
                                        {form.processing
                                            ? 'Submitting…'
                                            : 'Submit Request'}
                                    </button>
                                </div>
                            </div>
                        </form>

                        <aside className="booking-sidebar">
                            <section className="sidebar-panel">
                                <h2>How the Booking Process Works</h2>
                                {steps.map(([number, title, Icon]) => (
                                    <div className="sidebar-step" key={number}>
                                        <Icon aria-hidden="true" />
                                        <div>
                                            <strong>
                                                {number}. {title}
                                            </strong>
                                            <p>
                                                {number === '01'
                                                    ? 'Provide your service, container and schedule details.'
                                                    : number === '02'
                                                      ? 'Our team reviews your requirements and may contact you.'
                                                      : number === '03'
                                                        ? 'Receive confirmation once the request is approved.'
                                                        : 'We coordinate yard, container and truck movements.'}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </section>
                            <section className="sidebar-panel advantage-panel">
                                <h2>The CARGOSPACE Advantage</h2>
                                {[
                                    'Reliable & efficient operations',
                                    'Organized yard coordination',
                                    'Responsive, practical support',
                                ].map((text) => (
                                    <p key={text}>
                                        <CheckCircle2 />
                                        <span>
                                            <strong>{text}</strong>
                                            <small>
                                                Coordinated support for your
                                                logistics requirements.
                                            </small>
                                        </span>
                                    </p>
                                ))}
                            </section>
                            <img
                                className="booking-sidebar-image"
                                src="/images/booking/booking-support.webp"
                                alt="Truck moving alongside shipping containers"
                                loading="lazy"
                            />
                            <section className="need-help">
                                <Headphones />
                                <div>
                                    <h2>Need Help With Your Booking?</h2>
                                    <p>
                                        Contact the CARGOSPACE team if you have a
                                        question about your service request.
                                    </p>
                                    <Link
                                        href="/contact"
                                        className="button button-primary"
                                    >
                                        Contact Our Team{' '}
                                        <ArrowRight size={16} />
                                    </Link>
                                </div>
                            </section>
                        </aside>
                    </div>
                </div>
            </section>
            <FinalCTA
                heading="Ready to Schedule Your Next Move?"
                image="/images/booking/booking-support.webp"
            />
        </PublicLayout>
    );
}
