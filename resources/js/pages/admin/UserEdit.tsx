import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Save, UserCog } from 'lucide-react';

type EditableUser = { id: number; name: string; email: string; username?: string; role: string; is_active: boolean };

export default function UserEdit({ user }: { user: EditableUser }) {
    const form = useForm({ name: user.name ?? '', email: user.email ?? '', username: user.username ?? '', role: user.role ?? 'client', is_active: Boolean(user.is_active) });
    const submit = (event: React.FormEvent) => { event.preventDefault(); form.patch(`/admin/users/${user.id}`); };
    return <><Head title={`Edit ${user.name}`} /><div className="admin-page-heading"><div><span><UserCog size={14} /> USER MANAGEMENT</span><h1>Edit user</h1><p>Update account details and access role.</p></div><Link className="admin-back" href="/admin/users"><ArrowLeft size={16} /> Back to users</Link></div><form className="admin-panel admin-settings-form" onSubmit={submit}><div className="admin-form-grid"><label>Name<input value={form.data.name} onChange={(event) => form.setData('name', event.target.value)} /></label><label>Email<input type="email" value={form.data.email} onChange={(event) => form.setData('email', event.target.value)} /></label><label>Username<input value={form.data.username} onChange={(event) => form.setData('username', event.target.value)} /></label><label>Role<select value={form.data.role} onChange={(event) => form.setData('role', event.target.value)}><option value="client">Client</option><option value="admin">Admin</option><option value="yard_admin">Yard admin</option></select></label></div><label className="admin-checkbox"><input type="checkbox" checked={form.data.is_active} onChange={(event) => form.setData('is_active', event.target.checked)} /> Active account</label><button className="button button-primary" disabled={form.processing}><Save size={16} /> Save changes</button></form></>;
}
