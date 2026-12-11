import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import type { Booking } from '@/types/admin';

export default function BookingDetail({ booking }: { booking: Booking }) {
    const form = useForm({
        status: booking.status,
        scheduled_at: booking.scheduled_at_local ?? '',
        notes: '',
    });
    return (
        <>
            <Head title={booking.reference_number} />
            <Link className="admin-back" href="/admin/bookings">
                <ArrowLeft size={16} />
                Bookings
            </Link>
            <div className="admin-page-heading">
                <div>
                    <span>BOOKING REQUEST</span>
                    <h1>{booking.reference_number}</h1>
                    <p>
                        {booking.status} · {booking.service?.name}
                    </p>
                </div>
            </div>
            <div className="admin-detail-grid">
                <section className="admin-panel">
                    <h2>Request details</h2>
                    <dl className="admin-details">
                        {[
                            ['Company', booking.company_name],
                            ['Contact', booking.contact_person],
                            ['Email', booking.email],
                            ['Phone', booking.phone],
                            ['Operation', booking.operation_type],
                            ['Requested date', booking.requested_date],
                            [
                                'Containers',
                                `${booking.container_count ?? ''} · ${booking.container_size ?? 'size not specified'} · ${booking.container_type ?? 'type not specified'}`,
                            ],
                            ['Cargo', booking.cargo_type],
                            ['Origin', booking.origin_location],
                            ['Destination', booking.destination_location],
                            ['Truck arrangement', booking.truck_arrangement],
                        ].map(([label, value]) => (
                            <div key={label}>
                                <dt>{label}</dt>
                                <dd>{value || '—'}</dd>
                            </div>
                        ))}
                    </dl>
                    <h3>Submitted container numbers</h3>
                    <p>
                        {booking.containers
                            ?.map((item) => item.container_number)
                            .filter(Boolean)
                            .join(', ') || 'Not provided'}
                    </p>
                </section>
                <aside className="admin-panel">
                    <h2>Update request</h2>
                    <form
                        className="admin-edit-form"
                        onSubmit={(e) => {
                            e.preventDefault();
                            form.patch(`/admin/bookings/${booking.id}`);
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
                                    'Pending',
                                    'Under Review',
                                    'Confirmed',
                                    'In Progress',
                                    'Completed',
                                    'Rejected',
                                    'Cancelled',
                                ].map((s) => (
                                    <option key={s}>{s}</option>
                                ))}
                            </select>
                        </label>
                        <label>
                            Confirmed schedule
                            <input
                                type="datetime-local"
                                value={form.data.scheduled_at}
                                onChange={(e) =>
                                    form.setData('scheduled_at', e.target.value)
                                }
                            />
                        </label>
                        <label>
                            Internal note
                            <textarea
                                rows={3}
                                value={form.data.notes}
                                onChange={(e) =>
                                    form.setData('notes', e.target.value)
                                }
                            />
                        </label>
                        <button
                            className="button button-primary"
                            disabled={form.processing}
                        >
                            Save update
                        </button>
                    </form>
                    <h3>Status history</h3>
                    <ul className="status-history">
                        {booking.status_history?.map((item, i) => (
                            <li key={i}>
                                <strong>{item.new_status}</strong>
                                <span>{item.created_at}</span>
                                {item.user && <span>by {item.user.name}</span>}
                                {item.notes && <p>{item.notes}</p>}
                            </li>
                        ))}
                    </ul>
                </aside>
            </div>
        </>
    );
}
