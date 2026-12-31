import { Head, Link, router } from '@inertiajs/react';
import { Download, Search } from 'lucide-react';
import { useState } from 'react';
import type { Booking, Paginated } from '@/types/admin';
import { DataTable } from '@/pages/admin/Dashboard';

export default function Bookings({
    bookings,
    services,
    filters,
}: {
    bookings: Paginated<Booking>;
    services: { id: number; name: string }[];
    filters: Record<string, string>;
}) {
    const [search, setSearch] = useState(filters.search ?? '');
    const [status, setStatus] = useState(filters.status ?? '');
    const [service, setService] = useState(filters.service ?? '');
    const filter = (event: React.FormEvent) => {
        event.preventDefault();
        router.get(
            '/admin/bookings',
            { search, status, service },
            { preserveState: true },
        );
    };
    return (
        <>
            <Head title="Bookings" />
            <div className="admin-page-heading">
                <div>
                    <span>REQUEST MANAGEMENT</span>
                    <h1>Bookings</h1>
                    <p>Review booking requests and manage their status.</p>
                </div>
                <a
                    className="button button-primary"
                    href="/admin/bookings/export"
                >
                    <Download size={16} />
                    Export CSV
                </a>
            </div>
            <form className="admin-filters" onSubmit={filter}>
                <label>
                    <span>Search reference</span>
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="CARGOSPACE-…"
                    />
                </label>
                <label>
                    <span>Status</span>
                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                    >
                        <option value="">All statuses</option>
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
                    <span>Service</span>
                    <select
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                    >
                        <option value="">All services</option>
                        {services.map((s) => (
                            <option key={s.id} value={s.id}>
                                {s.name}
                            </option>
                        ))}
                    </select>
                </label>
                <button className="button button-primary">
                    <Search size={16} />
                    Filter
                </button>
            </form>
            <section className="admin-panel">
                <DataTable
                    headings={[
                        'Reference',
                        'Service',
                        'Company',
                        'Date requested',
                        'Status',
                        'Submitted',
                    ]}
                    rows={bookings.data.map((row) => [
                        <Link key="link" href={`/admin/bookings/${row.id}`}>
                            {row.reference_number}
                        </Link>,
                        row.service?.name ?? '—',
                        row.company_name ?? '—',
                        row.requested_date ?? '—',
                        row.status,
                        row.created_at?.slice(0, 10) ?? '—',
                    ])}
                />
            </section>
            <Pagination data={bookings} />
        </>
    );
}

export function Pagination({ data }: { data: Paginated<unknown> }) {
    return (
        <nav className="admin-pagination" aria-label="Pagination">
            {data.links.map((link, i) => (
                <button
                    key={i}
                    disabled={!link.url}
                    className={link.active ? 'active' : ''}
                    onClick={() => link.url && router.visit(link.url)}
                    dangerouslySetInnerHTML={{ __html: link.label }}
                />
            ))}
        </nav>
    );
}
