import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    ClipboardList,
    Mail,
    PackageCheck,
    Timer,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { Booking, Inquiry } from '@/types/admin';

export default function Dashboard({
    counts,
    bookings,
    inquiries,
}: {
    counts: Record<string, number>;
    bookings: Booking[];
    inquiries: Inquiry[];
}) {
    const stats: { label: string; value: number; icon: LucideIcon }[] = [
        { label: 'Pending bookings', value: counts.pending, icon: Timer },
        { label: 'Confirmed', value: counts.confirmed, icon: PackageCheck },
        { label: 'Completed', value: counts.completed, icon: ClipboardList },
        { label: 'New inquiries', value: counts.inquiries, icon: Mail },
    ];
    return (
        <>
            <Head title="Operations Dashboard" />
            <div className="admin-page-heading">
                <div>
                    <span>OPERATIONS</span>
                    <h1>Dashboard</h1>
                    <p>Current requests and inquiry activity.</p>
                </div>
            </div>
            <div className="admin-stat-grid">
                {stats.map(({ label, value, icon: Icon }) => (
                    <article key={label}>
                        <Icon size={21} />
                        <span>{label}</span>
                        <strong>{value}</strong>
                    </article>
                ))}
            </div>
            <div className="admin-panels">
                <section className="admin-panel">
                    <div className="admin-panel-heading">
                        <h2>Recent booking requests</h2>
                        <Link href="/admin/bookings">
                            All bookings <ArrowRight size={15} />
                        </Link>
                    </div>
                    <DataTable
                        rows={bookings.map((row) => [
                            <Link key="ref" href={`/admin/bookings/${row.id}`}>
                                {row.reference_number}
                            </Link>,
                            row.service?.name ?? '—',
                            row.status,
                            row.created_at?.slice(0, 10) ?? '',
                        ])}
                        headings={[
                            'Reference',
                            'Service',
                            'Status',
                            'Submitted',
                        ]}
                    />
                </section>
                <section className="admin-panel">
                    <div className="admin-panel-heading">
                        <h2>Recent inquiries</h2>
                        <Link href="/admin/inquiries">
                            All inquiries <ArrowRight size={15} />
                        </Link>
                    </div>
                    <DataTable
                        rows={inquiries.map((row) => [
                            row.reference_number,
                            row.full_name,
                            row.inquiry_type,
                            row.status,
                        ])}
                        headings={['Reference', 'Name', 'Type', 'Status']}
                    />
                </section>
            </div>
        </>
    );
}

export function DataTable({
    headings,
    rows,
}: {
    headings: string[];
    rows: (string | React.ReactNode)[][];
}) {
    return (
        <div className="admin-table-scroll">
            <table className="admin-table">
                <thead>
                    <tr>
                        {headings.map((heading) => (
                            <th key={heading}>{heading}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {rows.length ? (
                        rows.map((row, index) => (
                            <tr key={index}>
                                {row.map((value, i) => (
                                    <td key={i}>{value}</td>
                                ))}
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={headings.length}>
                                No records to show.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
