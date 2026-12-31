import { Link, useForm, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    Headphones,
    Mail,
    MapPin,
    Phone,
    Send,
    Warehouse,
} from 'lucide-react';
import type { FormEvent, ReactNode } from 'react';
import PublicLayout from '@/components/layout/PublicLayout';
import PageHero from '@/components/shared/PageHero';
import Capabilities from '@/components/shared/Capabilities';
import SectionLabel from '@/components/shared/SectionLabel';
import FinalCTA from '@/components/shared/FinalCTA';
import SuccessNotice from '@/components/shared/SuccessNotice';
import Seo from '@/components/shared/Seo';
import type { Company, SharedPageProps } from '@/types/apx';

type InquiryData = {
    full_name: string;
    company_name: string;
    email: string;
    phone: string;
    inquiry_type: string;
    message: string;
    consent: boolean;
    website: string;
};

export default function Contact({ company }: { company: Company }) {
    const page = usePage<SharedPageProps>();
    const success = page.props.flash?.inquirySuccess;
    const form = useForm<InquiryData>({
        full_name: '',
        company_name: '',
        email: '',
        phone: '',
        inquiry_type: '',
        message: '',
        consent: false,
        website: '',
    });
    const submit = (event: FormEvent) => {
        event.preventDefault();
        form.post('/contact', { preserveScroll: true });
    };
    const directContacts = [
        company.contact_phone && {
            label: 'Phone',
            value: company.contact_phone,
            href: `tel:${company.contact_phone}`,
            icon: Phone,
        },
        company.contact_email && {
            label: 'Email',
            value: company.contact_email,
            href: `mailto:${company.contact_email}`,
            icon: Mail,
        },
        (company.office_address || company.yard_address) && {
            label: 'Office / Yard Location',
            value: company.office_address || company.yard_address,
            href: company.map_url,
            icon: MapPin,
        },
    ].filter(Boolean) as {
        label: string;
        value: string;
        href?: string;
        icon: typeof Phone;
    }[];

    return (
        <PublicLayout active="contact" company={company}>
            <Seo
                title="Contact CARGOSPACE BOOKING"
                description="Contact CARGOSPACE BOOKING about container yard operations, service requests, and logistics coordination."
            />
            <PageHero
                image="/images/contact/contact-hero.webp"
                label="CONTACT CARGOSPACE BOOKING"
                title={
                    <>
                        Let’s Talk
                        <br className="desktop-only" /> Logistics.
                    </>
                }
                description="Have a question, a service request or a logistics need? Send us a message and the CARGOSPACE team can help direct your inquiry."
                secondary="Learn About Our Services"
                compact
            />
            <Capabilities />

            <section className="section contact-main">
                <div className="contact-columns container">
                    <div className="contact-form-wrap">
                        <SectionLabel>01 / GET IN TOUCH</SectionLabel>
                        <h2>Send Us an Inquiry.</h2>
                        <p>
                            Tell us about your logistics needs, and we’ll direct
                            your inquiry to the right team.
                        </p>
                        {success && (
                            <SuccessNotice title="Your inquiry has been received.">
                                <p>
                                    Reference:{' '}
                                    <strong>{success.reference}</strong>. Your
                                    inquiry is saved for the CARGOSPACE team to review.
                                </p>
                            </SuccessNotice>
                        )}
                        <form
                            className="contact-form"
                            onSubmit={submit}
                            noValidate
                        >
                            <div className="form-grid two">
                                <FormField
                                    label="Full Name"
                                    required
                                    error={form.errors.full_name}
                                >
                                    <input
                                        autoComplete="name"
                                        value={form.data.full_name}
                                        onChange={(e) =>
                                            form.setData(
                                                'full_name',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Enter your full name"
                                    />
                                </FormField>
                                <FormField
                                    label="Company"
                                    required
                                    error={form.errors.company_name}
                                >
                                    <input
                                        autoComplete="organization"
                                        value={form.data.company_name}
                                        onChange={(e) =>
                                            form.setData(
                                                'company_name',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Enter company name"
                                    />
                                </FormField>
                                <FormField
                                    label="Email Address"
                                    required
                                    error={form.errors.email}
                                >
                                    <input
                                        type="email"
                                        autoComplete="email"
                                        value={form.data.email}
                                        onChange={(e) =>
                                            form.setData(
                                                'email',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Enter your email address"
                                    />
                                </FormField>
                                <FormField
                                    label="Phone Number"
                                    required
                                    error={form.errors.phone}
                                >
                                    <input
                                        type="tel"
                                        autoComplete="tel"
                                        value={form.data.phone}
                                        onChange={(e) =>
                                            form.setData(
                                                'phone',
                                                e.target.value,
                                            )
                                        }
                                        placeholder="Enter your phone number"
                                    />
                                </FormField>
                            </div>
                            <FormField
                                label="Inquiry Type"
                                required
                                error={form.errors.inquiry_type}
                            >
                                <select
                                    value={form.data.inquiry_type}
                                    onChange={(e) =>
                                        form.setData(
                                            'inquiry_type',
                                            e.target.value,
                                        )
                                    }
                                >
                                    <option value="">
                                        Select an inquiry type
                                    </option>
                                    {[
                                        'General Inquiry',
                                        'Service Inquiry',
                                        'Booking Assistance',
                                        'Yard Operations',
                                        'Truck Coordination',
                                        'Other',
                                    ].map((type) => (
                                        <option key={type}>{type}</option>
                                    ))}
                                </select>
                            </FormField>
                            <FormField
                                label="Message"
                                required
                                error={form.errors.message}
                            >
                                <textarea
                                    rows={5}
                                    maxLength={3000}
                                    value={form.data.message}
                                    onChange={(e) =>
                                        form.setData('message', e.target.value)
                                    }
                                    placeholder="Tell us about your requirements, shipment or service request…"
                                />
                            </FormField>
                            <div className="honeypot" aria-hidden="true">
                                <input
                                    tabIndex={-1}
                                    autoComplete="off"
                                    value={form.data.website}
                                    onChange={(e) =>
                                        form.setData('website', e.target.value)
                                    }
                                />
                            </div>
                            <div className="contact-submit">
                                <label className="consent-label">
                                    <input
                                        type="checkbox"
                                        checked={form.data.consent}
                                        onChange={(e) =>
                                            form.setData(
                                                'consent',
                                                e.target.checked,
                                            )
                                        }
                                    />
                                    <span>
                                        I acknowledge the{' '}
                                        <Link href="/privacy-policy">
                                            Privacy Policy
                                        </Link>{' '}
                                        for handling the information in this
                                        inquiry.
                                    </span>
                                </label>
                                {form.errors.consent && (
                                    <span className="field-error">
                                        {form.errors.consent}
                                    </span>
                                )}
                                <button
                                    className="button button-primary"
                                    disabled={form.processing}
                                >
                                    <Send size={16} />
                                    {form.processing
                                        ? 'Sending…'
                                        : 'Send Inquiry'}
                                </button>
                            </div>
                        </form>
                    </div>
                    <aside className="contact-info">
                        <SectionLabel>02 / CONTACT INFORMATION</SectionLabel>
                        <h2>Reach Us Directly.</h2>
                        <p>
                            For questions about a service or booking, contact
                            CARGOSPACE using the information below.
                        </p>
                        <div className="contact-direct-list">
                            {directContacts.map(
                                ({ label, value, href, icon: Icon }) => (
                                    <div className="contact-direct" key={label}>
                                        <Icon />
                                        <div>
                                            <h3>{label}</h3>
                                            {href ? (
                                                <a href={href}>{value}</a>
                                            ) : (
                                                <p>{value}</p>
                                            )}
                                        </div>
                                        {href && (
                                            <ArrowRight className="contact-arrow" />
                                        )}
                                    </div>
                                ),
                            )}
                            {directContacts.length === 0 && (
                                <div className="contact-pending">
                                    <strong>
                                        Contact details are being configured.
                                    </strong>
                                    <span>
                                        Use the inquiry form and the CARGOSPACE team
                                        will follow up using the email address
                                        you provide.
                                    </span>
                                </div>
                            )}
                        </div>
                        <img
                            className="contact-yard-photo"
                            src="/images/contact/contact-yard.webp"
                            alt="Container yard lifting operation with a yard coordinator"
                            width="720"
                            height="380"
                            loading="lazy"
                        />
                    </aside>
                </div>
            </section>

            {(company.office_address || company.yard_address) && (
                <section className="section location-section">
                    <div className="location-layout container">
                        <div>
                            <SectionLabel>
                                03 / OUR LOCATION &amp; OPERATIONS
                            </SectionLabel>
                            <h2>Our Location &amp; Operations.</h2>
                            <p>
                                Contact CARGOSPACE to discuss your logistics
                                requirements and coordinate your next move.
                            </p>
                            {company.map_url && (
                                <a
                                    className="text-link"
                                    href={company.map_url}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    Get directions <ArrowRight size={16} />
                                </a>
                            )}
                        </div>
                        <div className="location-cards">
                            <article>
                                <Warehouse />
                                <div>
                                    <h3>Container Yard Operations</h3>
                                    <p>
                                        Organized container positioning, storage
                                        and movement.
                                    </p>
                                </div>
                            </article>
                            <article>
                                <MapPin />
                                <div>
                                    <h3>Office &amp; Coordination</h3>
                                    <p>
                                        {company.office_address ||
                                            company.yard_address}
                                    </p>
                                </div>
                            </article>
                        </div>
                    </div>
                </section>
            )}

            <section
                className="support-banner"
                style={{
                    backgroundImage:
                        'linear-gradient(90deg,rgba(7,35,67,.95),rgba(7,35,67,.48) 66%,rgba(7,35,67,.05)),url("/images/contact/contact-support.webp")',
                }}
            >
                <div className="support-copy container">
                    <SectionLabel light>
                        04 / RESPONSE &amp; SUPPORT
                    </SectionLabel>
                    <h2>We’re Here to Help.</h2>
                    <p>
                        Send us your question or service requirements and the
                        CARGOSPACE team can help with the next steps.
                    </p>
                    <Link
                        href="/services"
                        className="button button-outline-light"
                    >
                        Our Service Commitment <ArrowRight size={17} />
                    </Link>
                </div>
            </section>
            <div className="support-promises">
                <div className="container">
                    <div>
                        <Headphones />
                        <strong>Dedicated Support</strong>
                        <span>A team ready to assist with your inquiry.</span>
                    </div>
                    <div>
                        <CheckIcon />
                        <strong>Service Guidance</strong>
                        <span>
                            Discuss a logistics solution for your needs.
                        </span>
                    </div>
                </div>
            </div>
            <FinalCTA heading="Ready to Book a Service?" />
        </PublicLayout>
    );
}

function CheckIcon() {
    return (
        <span className="check-icon" aria-hidden="true">
            ✓
        </span>
    );
}
function FormField({
    label,
    required,
    error,
    children,
}: {
    label: string;
    required?: boolean;
    error?: string;
    children: ReactNode;
}) {
    return (
        <label className="form-field">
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
