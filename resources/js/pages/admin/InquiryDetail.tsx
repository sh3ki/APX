import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Mail, Phone } from 'lucide-react';
import type { Inquiry } from '@/types/admin';

export default function InquiryDetail({ inquiry }: { inquiry: Inquiry }) {
    const form = useForm({ status: inquiry.status });
    return (
        <>
            <Head title={inquiry.reference_number}>
                <meta name="robots" content="noindex,nofollow" />
            </Head>
            <Link className="admin-back" href="/admin/inquiries">
                <ArrowLeft size={16} />
                Inquiries
            </Link>
            <div className="admin-page-heading">
                <div>
                    <span>CONTACT INQUIRY</span>
                    <h1>{inquiry.reference_number}</h1>
                    <p>
                        {inquiry.status} · {inquiry.inquiry_type}
                    </p>
                </div>
            </div>
            <div className="admin-detail-grid">
                <section className="admin-panel">
                    <h2>Inquiry details</h2>
                    <dl className="admin-details">
                        {[
                            ['Name', inquiry.full_name],
                            ['Company', inquiry.company_name],
                            ['Email', inquiry.email],
                            ['Phone', inquiry.phone],
                            ['Inquiry type', inquiry.inquiry_type],
                            ['Received', inquiry.created_at],
                        ].map(([label, value]) => (
                            <div key={label}>
                                <dt>{label}</dt>
                                <dd>{value || '—'}</dd>
                            </div>
                        ))}
                    </dl>
                    <h3>Message</h3>
                    <p className="inquiry-message">{inquiry.message}</p>
                    <div className="admin-contact-actions">
                        <a
                            className="button button-outline-blue"
                            href={`mailto:${inquiry.email}`}
                        >
                            <Mail size={15} />
                            Email contact
                        </a>
                        <a
                            className="button button-outline-blue"
                            href={`tel:${inquiry.phone}`}
                        >
                            <Phone size={15} />
                            Call contact
                        </a>
                    </div>
                </section>
                <aside className="admin-panel">
                    <h2>Update inquiry status</h2>
                    <p className="admin-note">
                        Changing this status does not send an email or mark a
                        reply as delivered.
                    </p>
                    <form
                        className="admin-edit-form"
                        onSubmit={(event) => {
                            event.preventDefault();
                            form.patch(`/admin/inquiries/${inquiry.id}`);
                        }}
                    >
                        <label>
                            Status
                            <select
                                value={form.data.status}
                                onChange={(e) =>
                                    form.setData('status', e.target.value)
                                }
                            >
                                {[
                                    'New',
                                    'Reviewed',
                                    'Responded',
                                    'Archived',
                                ].map((status) => (
                                    <option key={status}>{status}</option>
                                ))}
                            </select>
                        </label>
                        <button
                            className="button button-primary"
                            disabled={form.processing}
                        >
                            Save status
                        </button>
                    </form>
                </aside>
            </div>
        </>
    );
}
