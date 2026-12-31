import { Head, router, useForm } from '@inertiajs/react';
import { Mail, Search, X } from 'lucide-react';
import { useState } from 'react';
import AdminModal from '@/components/shared/AdminModal';
import type { Inquiry, Paginated } from '@/types/admin';
import { DataTable } from '@/pages/admin/Dashboard';
import { Pagination } from '@/pages/admin/Bookings';

function InquiryModal({ inquiry, statuses, open, onOpenChange }: { inquiry: Inquiry | null; statuses: string[]; open: boolean; onOpenChange: (open: boolean) => void }) {
    const form = useForm({ status: inquiry?.status ?? statuses[0] ?? 'New' });
    if (!inquiry) return null;
    const submit = (event: React.FormEvent) => { event.preventDefault(); form.patch('/admin/inquiries/' + inquiry.id, { onSuccess: () => onOpenChange(false), preserveScroll: true }); };
    const value = (item?: string) => item || '—';
    return (
        <AdminModal open={open} onOpenChange={onOpenChange} eyebrow="CONTACT INQUIRY" title={inquiry.reference_number} description={inquiry.status + ' · ' + inquiry.inquiry_type} wide>
            <dl className="admin-modal-details">
                <div><dt>Name</dt><dd>{inquiry.full_name}</dd></div>
                <div><dt>Company</dt><dd>{value(inquiry.company_name)}</dd></div>
                <div><dt>Email</dt><dd>{inquiry.email}</dd></div>
                <div><dt>Phone</dt><dd>{value(inquiry.phone)}</dd></div>
                <div><dt>Inquiry type</dt><dd>{inquiry.inquiry_type}</dd></div>
                <div><dt>Received</dt><dd>{inquiry.created_at ? new Date(inquiry.created_at).toLocaleString() : '—'}</dd></div>
            </dl>
            <p className="admin-modal-message">{value(inquiry.message)}</p>
            <form className="admin-modal-form" onSubmit={submit}>
                <label>Status<select value={form.data.status} onChange={(event) => form.setData('status', event.target.value)}>{statuses.map((status) => <option key={status}>{status}</option>)}</select></label>
                <div className="admin-modal-actions"><a className="button admin-modal-cancel" href={'mailto:' + inquiry.email}>Email contact</a><button type="button" className="button admin-modal-cancel" onClick={() => onOpenChange(false)}><X size={15} /> Close</button><button className="button button-primary" disabled={form.processing}>{form.processing ? 'Saving…' : 'Save status'}</button></div>
            </form>
        </AdminModal>
    );
}

export default function Inquiries({ inquiries, filters, statuses = ['New', 'Replied', 'Completed', 'To Follow', 'Closed'] }: { inquiries: Paginated<Inquiry>; filters: Record<string, string>; statuses?: string[] }) {
    const [search, setSearch] = useState(filters.search ?? '');
    const [status, setStatus] = useState(filters.status ?? '');
    const [selected, setSelected] = useState<Inquiry | null>(null);
    const filter = (event: React.FormEvent) => { event.preventDefault(); router.get('/admin/inquiries', { search, status }, { preserveState: true }); };
    const updateStatus = (id: number, nextStatus: string) => router.patch('/admin/inquiries/' + id, { status: nextStatus }, { preserveScroll: true });
    return (
        <>
            <Head title="Inquiries"><meta name="robots" content="noindex,nofollow" /></Head>
            <div className="admin-page-heading"><div><span><Mail size={14} /> CONTACT MANAGEMENT</span><h1>Inquiries</h1><p>Review customer inquiries submitted through the website.</p></div></div>
            <form className="admin-filters" onSubmit={filter}><label><span>Search name, email or reference</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Name, company, email, or reference" /></label><label><span>Status</span><select value={status} onChange={(event) => setStatus(event.target.value)}><option value="">All statuses</option>{statuses.map((item) => <option key={item}>{item}</option>)}</select></label><button className="button button-primary"><Search size={16} /> Filter</button></form>
            <section className="admin-panel"><DataTable headings={['Reference', 'Name', 'Email', 'Inquiry type', 'Status', 'Submitted', 'Action']} rows={inquiries.data.map((row) => [<button className="admin-table-link" type="button" key="ref" onClick={() => setSelected(row)}>{row.reference_number}</button>, row.full_name, row.email, row.inquiry_type, <span className={'admin-inquiry-status ' + row.status.toLowerCase().replaceAll(' ', '-')} key="badge">{row.status}</span>, row.created_at ? new Date(row.created_at).toLocaleDateString() : '—', <select key="status" aria-label={'Update status for ' + row.reference_number} value={row.status} onChange={(event) => updateStatus(row.id, event.target.value)}>{statuses.map((item) => <option key={item}>{item}</option>)}</select>])} /></section>
            <Pagination data={inquiries} />
            <InquiryModal key={selected?.id ?? 'none'} inquiry={selected} statuses={statuses} open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)} />
        </>
    );
}
