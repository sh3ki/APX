import { Head, Link, router } from '@inertiajs/react';
import { Search } from 'lucide-react';
import { useState } from 'react';
import type { Inquiry, Paginated } from '@/types/admin';
import { DataTable } from '@/pages/admin/Dashboard';
import { Pagination } from '@/pages/admin/Bookings';

export default function Inquiries({
    inquiries,
    filters,
    statuses = ['New', 'Replied', 'Completed', 'To Follow', 'Closed'],
}: {
    inquiries: Paginated<Inquiry>;
    filters: Record<string, string>;
    statuses?: string[];
}) {
    const [search, setSearch] = useState(filters.search ?? '');
    const [status, setStatus] = useState(filters.status ?? '');
    const filter = (event: React.FormEvent) => {
        event.preventDefault();
        router.get(
            '/admin/inquiries',
            { search, status },
            { preserveState: true },
        );
    };
    return (
        <>
            <Head title="Inquiries">
                <meta name="robots" content="noindex,nofollow" />
            </Head>
            <div className="admin-page-heading">
                <div>
                    <span>CONTACT MANAGEMENT</span>
                    <h1>Inquiries</h1>
                    <p>
                        Review customer inquiries submitted through the website.
                    </p>
                </div>
            </div>
            <form className="admin-filters" onSubmit={filter}>
                <label>
                    <span>Search name, email or reference</span>
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </label>
                <label>
                    <span>Status</span>
                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                    >
                        <option value="">All statuses</option>
                        {statuses.map(
                            (s) => (
                                <option key={s}>{s}</option>
                            ),
                        )}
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
                        'Name',
                        'Email',
                        'Inquiry type',
                        'Status',
                        'Submitted',
                        'Action',
                    ]}
                    rows={inquiries.data.map((row) => [
                        <Link key="ref" href={`/admin/inquiries/${row.id}`}>
                            {row.reference_number}
                        </Link>,
                        row.full_name,
                        row.email,
                        row.inquiry_type,
                        row.status,
                        row.created_at?.slice(0, 10) ?? '—',
                        <select
                            key="status"
                            aria-label={`Update status for ${row.reference_number}`}
                            defaultValue={row.status}
                            onChange={(e) =>
                                router.patch(`/admin/inquiries/${row.id}`, {
                                    status: e.target.value,
                                })
                            }
                        >
                            {statuses.map(
                                (s) => (
                                    <option key={s}>{s}</option>
                                ),
                            )}
                        </select>,
                    ])}
                />
            </section>
            <Pagination data={inquiries} />
        </>
    );
}
