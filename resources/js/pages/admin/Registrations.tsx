import { Head, router } from '@inertiajs/react';
import { Check, FileText, Search, UserCheck, X } from 'lucide-react';
import { useState } from 'react';
import AdminModal from '@/components/shared/AdminModal';
import { DataTable } from '@/pages/admin/Dashboard';
import { Pagination } from '@/pages/admin/Bookings';
import type { Paginated } from '@/types/admin';

type Registration = { id: number; name: string; email: string; username?: string; profile_picture_path?: string; company_name?: string; business_address?: string; company_type?: string; position?: string; mobile_number?: string; registration_status: string; registration_attachments?: { id: number; file_path: string; original_name: string }[] };

function RegistrationModal({ registration, open, onOpenChange, updateStatus }: { registration: Registration | null; open: boolean; onOpenChange: (open: boolean) => void; updateStatus: (id: number, status: 'approved' | 'inactive') => void }) {
    if (!registration) return null;
    const value = (item?: string) => item || '—';
    return (
        <AdminModal open={open} onOpenChange={onOpenChange} eyebrow="ACCOUNT REVIEW" title={registration.company_name || registration.name} description="Review the submitted account and registration documents." wide>
            <dl className="admin-modal-details">
                <div><dt>Full name</dt><dd>{registration.name}</dd></div>
                <div><dt>Email</dt><dd>{registration.email}</dd></div>
                <div><dt>Username</dt><dd>{value(registration.username)}</dd></div>
                <div><dt>Company type</dt><dd>{value(registration.company_type)}</dd></div>
                <div><dt>Full name</dt><dd>{registration.name}</dd></div>
                <div><dt>Position / mobile</dt><dd>{value(registration.position)} · {value(registration.mobile_number)}</dd></div>
                <div><dt>Business address</dt><dd>{value(registration.business_address)}</dd></div>
                <div><dt>Status</dt><dd>{registration.registration_status === 'inactive' ? 'Declined' : registration.registration_status}</dd></div>
            </dl>
            <div className="admin-modal-section"><strong>Submitted files</strong><div className="admin-document-list">{registration.profile_picture_path && <a href={'/' + registration.profile_picture_path} target="_blank" rel="noreferrer">View profile image</a>}{registration.registration_attachments?.length ? registration.registration_attachments.map((file) => <a key={file.id} href={'/' + file.file_path} target="_blank" rel="noreferrer"><FileText size={14} /> {file.original_name}</a>) : <span>No registration documents.</span>}</div></div>
            <div className="admin-modal-actions"><button type="button" className="button admin-modal-cancel" onClick={() => onOpenChange(false)}><X size={15} /> Close</button><button type="button" className="button button-primary" onClick={() => updateStatus(registration.id, 'inactive')}><X size={15} /> Decline</button><button type="button" className="button button-success" onClick={() => updateStatus(registration.id, 'approved')}><Check size={15} /> Approve</button></div>
        </AdminModal>
    );
}

export default function Registrations({ registrations, filters }: { registrations: Paginated<Registration>; filters: { search?: string; status?: string } }) {
    const [search, setSearch] = useState(filters.search ?? '');
    const [status, setStatus] = useState(filters.status ?? 'pending');
    const [selected, setSelected] = useState<Registration | null>(null);
    const filter = (event: React.FormEvent) => { event.preventDefault(); router.get('/admin/registrations', { search, status }, { preserveState: true }); };
    const setRegistrationStatus = (id: number, registration_status: 'approved' | 'inactive') => router.patch('/admin/registrations/' + id, { registration_status }, { onSuccess: () => setSelected(null), preserveScroll: true });
    return (
        <>
            <Head title="Registrations" />
            <div className="admin-page-heading"><div><span><UserCheck size={14} /> ACCOUNT REVIEW</span><h1>Registrations</h1><p>Review submitted company details and approve or decline account registrations.</p></div><button className="button button-primary" type="button" onClick={() => { setStatus('pending'); router.get('/admin/registrations', { status: 'pending' }, { preserveState: true }); }}><UserCheck size={16} /> Pending reviews</button></div>
            <form className="admin-filters" onSubmit={filter}><label><span>Search registrations</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Company, name, or email" /></label><label><span>Status</span><select value={status} onChange={(event) => setStatus(event.target.value)}><option value="pending">Pending</option><option value="approved">Approved</option><option value="inactive">Declined</option><option value="">All statuses</option></select></label><button className="button button-primary"><Search size={16} /> Filter</button></form>
            <section className="admin-panel admin-registration-panel"><DataTable headings={['Full name', 'Company details', 'Position / mobile', 'Profile', 'Documents', 'Status', 'Actions']} rows={registrations.data.map((registration) => [<button className="admin-table-link" type="button" key="name" onClick={() => setSelected(registration)}>{registration.name}</button>, <div key="company"><strong>{registration.company_name ?? '—'}</strong><small>{registration.company_type ?? '—'}</small><small>{registration.business_address ?? '—'}</small></div>, <div key="contact"><strong>{registration.position ?? '—'}</strong><small>{registration.mobile_number ?? '—'}</small></div>, registration.profile_picture_path ? <button className="admin-table-link" type="button" key="profile" onClick={() => setSelected(registration)}>View image</button> : '—', <button className="admin-table-link" type="button" key="docs" onClick={() => setSelected(registration)}>{registration.registration_attachments?.length ? registration.registration_attachments.length + ' file(s)' : 'No files'}</button>, registration.registration_status === 'inactive' ? 'Declined' : registration.registration_status, <span className="admin-row-actions admin-registration-actions" key="actions"><button type="button" className="approve" onClick={() => setRegistrationStatus(registration.id, 'approved')}><Check size={15} /> Approve</button><button type="button" className="decline" onClick={() => setRegistrationStatus(registration.id, 'inactive')}><X size={15} /> Decline</button></span>])} /></section>
            <Pagination data={registrations} />
            <RegistrationModal registration={selected} open={Boolean(selected)} onOpenChange={(open) => !open && setSelected(null)} updateStatus={setRegistrationStatus} />
        </>
    );
}
