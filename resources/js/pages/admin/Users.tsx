import { Head, router, useForm } from '@inertiajs/react';
import { Pencil, Search, Trash2, UserPlus, Users as UsersIcon, X } from 'lucide-react';
import { useState } from 'react';
import AdminModal from '@/components/shared/AdminModal';
import { DataTable } from '@/pages/admin/Dashboard';
import { Pagination } from '@/pages/admin/Bookings';
import type { Paginated } from '@/types/admin';

type AdminUser = { id: number; name: string; email: string; username?: string; role: string; is_active: boolean; company_name?: string; company_type?: string; position?: string; mobile_number?: string; profile_picture_path?: string | null; container_yard?: { name?: string; code?: string } | null };
type YardOption = { id: number; name: string; code: string };
type UserFormValues = { name: string; email: string; username: string; password: string; password_confirmation: string; role: string; is_active: boolean; company_name: string; business_address: string; company_type: string; position: string; mobile_number: string; container_yard_id: string };

function UserFormModal({ user, defaultRole, yards, open, onOpenChange }: { user: AdminUser | null; defaultRole: string; yards: YardOption[]; open: boolean; onOpenChange: (open: boolean) => void }) {
    const editing = Boolean(user);
    const form = useForm<UserFormValues>({ name: user?.name ?? '', email: user?.email ?? '', username: user?.username ?? '', password: '', password_confirmation: '', role: user?.role ?? defaultRole, is_active: user?.is_active ?? true, company_name: user?.company_name ?? '', business_address: '', company_type: user?.company_type ?? '', position: user?.position ?? '', mobile_number: user?.mobile_number ?? '', container_yard_id: '' });
    const client = form.data.role === 'client';
    const yardAdmin = form.data.role === 'yard_admin';
    const submit = (event: React.FormEvent) => {
        event.preventDefault();
        const options = { onSuccess: () => onOpenChange(false), preserveScroll: true };
        if (editing && user) form.patch('/admin/users/' + user.id, options);
        else form.post('/admin/users', options);
    };
    return (
        <AdminModal open={open} onOpenChange={onOpenChange} eyebrow="USER MANAGEMENT" title={editing ? 'Edit user' : 'Add ' + (client ? 'client' : yardAdmin ? 'yard admin' : 'admin')} description={editing ? 'Update account details and access role.' : 'Create an account directly from the operations portal.'}>
            <form className="admin-modal-form" onSubmit={submit}>
                <div className="admin-modal-form-grid">
                    {client && <><label>Company name<input required value={form.data.company_name} onChange={(event) => form.setData('company_name', event.target.value)} /></label><label>Business address<input required value={form.data.business_address} onChange={(event) => form.setData('business_address', event.target.value)} /></label><label>Company type<select required value={form.data.company_type} onChange={(event) => form.setData('company_type', event.target.value)}><option value="">Select company type</option>{['Trucking Company', 'Broker', 'Forwarder', 'Consignee', 'Shipping Line'].map((type) => <option key={type}>{type}</option>)}</select></label><label>Full name<input required value={form.data.name} onChange={(event) => form.setData('name', event.target.value)} /></label><label>Email address<input required type="email" value={form.data.email} onChange={(event) => form.setData('email', event.target.value)} /></label><label>Username<input required value={form.data.username} onChange={(event) => form.setData('username', event.target.value)} /></label><label>Position<input required value={form.data.position} onChange={(event) => form.setData('position', event.target.value)} /></label><label>Mobile number<input required value={form.data.mobile_number} onChange={(event) => form.setData('mobile_number', event.target.value)} placeholder="09XX XXX XXXX" /></label></>}
                    {!client && <><label>Name<input required value={form.data.name} onChange={(event) => form.setData('name', event.target.value)} /></label><label>Username<input required value={form.data.username} onChange={(event) => form.setData('username', event.target.value)} /></label><label>Email address<input required type="email" value={form.data.email} onChange={(event) => form.setData('email', event.target.value)} /></label>{yardAdmin && <label>Container yard<select required value={form.data.container_yard_id} onChange={(event) => form.setData('container_yard_id', event.target.value)}><option value="">Select container yard</option>{yards.map((yard) => <option key={yard.id} value={yard.id}>{yard.name} ({yard.code})</option>)}</select></label>}</>}
                    {!editing && <><label>Password<input required type="password" minLength={12} value={form.data.password} onChange={(event) => form.setData('password', event.target.value)} placeholder="Minimum 12 characters" /></label><label>Confirm password<input required type="password" minLength={12} value={form.data.password_confirmation} onChange={(event) => form.setData('password_confirmation', event.target.value)} /></label></>}
                </div>
                <label className="admin-checkbox"><input type="checkbox" checked={form.data.is_active} onChange={(event) => form.setData('is_active', event.target.checked)} /> Active account</label>
                {Object.values(form.errors).map((error) => <small className="admin-form-error" key={error}>{error}</small>)}
                <div className="admin-modal-actions"><button type="button" className="button admin-modal-cancel" onClick={() => onOpenChange(false)}><X size={15} /> Cancel</button><button className="button button-primary" disabled={form.processing}>{form.processing ? 'Saving…' : editing ? 'Save changes' : 'Create user'}</button></div>
            </form>
        </AdminModal>
    );
}

export default function Users({ users, filters, yards = [] }: { users: Paginated<AdminUser>; filters: { search?: string; role?: string }; yards?: YardOption[] }) {
    const [search, setSearch] = useState(filters.search ?? '');
    const [role, setRole] = useState(filters.role || 'client');
    const [modal, setModal] = useState<'add' | 'edit' | null>(null);
    const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null);
    const filter = (event: React.FormEvent) => { event.preventDefault(); router.get('/admin/users', { search, role }, { preserveState: true }); };
    const selectRole = (nextRole: string) => { setRole(nextRole); router.get('/admin/users', { search, role: nextRole }, { preserveState: true }); };
    const openEdit = (user: AdminUser) => { setSelectedUser(user); setModal('edit'); };
    const closeModal = () => { setModal(null); setSelectedUser(null); };
    const actionCell = (user: AdminUser) => <span className="admin-row-actions" key={user.id}><button type="button" onClick={() => openEdit(user)} aria-label={'Edit ' + user.name}><Pencil size={15} /></button><button type="button" className="delete" onClick={() => { if (window.confirm('Delete this user?')) router.delete('/admin/users/' + user.id); }} aria-label={'Delete ' + user.name}><Trash2 size={15} /></button></span>;
    const profileCell = (user: AdminUser) => <div className="admin-user-identity" key="profile">{user.profile_picture_path ? <img src={'/' + user.profile_picture_path} alt="" /> : <span className="admin-user-avatar">{user.name.charAt(0).toUpperCase()}</span>}<strong>{user.name}</strong></div>;
    const accountCell = (user: AdminUser) => <div key="account"><strong>{user.email}</strong><small>@{user.username ?? '—'}</small></div>;
    const clientRows = users.data.map((user) => [profileCell(user), accountCell(user), <div key="company"><strong>{user.company_name ?? '—'}</strong><small>{user.company_type ?? '—'}</small></div>, <div key="contact"><strong>{user.position ?? '—'}</strong><small>{user.mobile_number ?? '—'}</small></div>, <span className={'admin-status-badge ' + (user.is_active ? '' : 'inactive')} key="status">{user.is_active ? 'Active' : 'Inactive'}</span>, actionCell(user)]);
    const yardAdminRows = users.data.map((user) => [profileCell(user), accountCell(user), user.container_yard?.name ?? '—', <span className={'admin-status-badge ' + (user.is_active ? '' : 'inactive')} key="status">{user.is_active ? 'Active' : 'Inactive'}</span>, actionCell(user)]);
    const adminRows = users.data.map((user) => [profileCell(user), accountCell(user), <span className={'admin-status-badge ' + (user.is_active ? '' : 'inactive')} key="status">{user.is_active ? 'Active' : 'Inactive'}</span>, actionCell(user)]);
    const table = role === 'client' ? { headings: ['Profile', 'Account', 'Company', 'Contact', 'Status', 'Actions'], rows: clientRows } : role === 'yard_admin' ? { headings: ['Profile', 'Account', 'Yard', 'Status', 'Actions'], rows: yardAdminRows } : { headings: ['Profile', 'Account', 'Status', 'Actions'], rows: adminRows };
    return (
        <>
            <Head title="Users" />
            <div className="admin-page-heading"><div><span><UsersIcon size={14} /> USER MANAGEMENT</span><h1>Users</h1><p>Manage client, administrator, and yard administrator accounts.</p></div><button className="button button-primary" type="button" onClick={() => { setSelectedUser(null); setModal('add'); }}><UserPlus size={16} /> Add {role === 'client' ? 'client' : role === 'yard_admin' ? 'yard admin' : 'admin'}</button></div>
            <div className="admin-tabs" role="tablist" aria-label="User roles">{[['client', 'Client'], ['yard_admin', 'Yard admin'], ['admin', 'Admin']].map(([value, label]) => <button key={value} type="button" role="tab" aria-selected={role === value} className={role === value ? 'active' : ''} onClick={() => selectRole(value)}>{label}</button>)}</div>
            <form className="admin-filters" onSubmit={filter}><label><span>Search users</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Name, email, or username" /></label><button className="button button-primary"><Search size={16} /> Filter</button></form>
            <section className="admin-panel"><DataTable headings={table.headings} rows={table.rows} /></section>
            <Pagination data={users} />
            <UserFormModal key={(modal ?? 'closed') + '-' + (selectedUser?.id ?? 'new') + '-' + role} user={modal === 'edit' ? selectedUser : null} defaultRole={role} yards={yards} open={modal !== null} onOpenChange={(open) => !open && closeModal()} />
        </>
    );
}
