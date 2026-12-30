import { Head, Link, router } from '@inertiajs/react';
import { Search, UserPlus, Pencil, Trash2, Users as UsersIcon } from 'lucide-react';
import { useState } from 'react';
import { DataTable } from '@/pages/admin/Dashboard';
import { Pagination } from '@/pages/admin/Bookings';
import type { Paginated } from '@/types/admin';

type AdminUser = { id: number; name: string; email: string; username?: string; role: string; is_active: boolean; company_name?: string };

export default function Users({ users, filters }: { users: Paginated<AdminUser>; filters: { search?: string; role?: string } }) {
    const [search, setSearch] = useState(filters.search ?? '');
    const [role, setRole] = useState(filters.role ?? '');
    const filter = (event: React.FormEvent) => { event.preventDefault(); router.get('/admin/users', { search, role }, { preserveState: true }); };
    return <><Head title="Users" /><div className="admin-page-heading"><div><span><UsersIcon size={14} /> USER MANAGEMENT</span><h1>Users</h1><p>Manage client, administrator, and yard administrator accounts.</p></div><Link className="button button-primary" href="/admin/users?role=client"><UserPlus size={16} /> Add user</Link></div><form className="admin-filters" onSubmit={filter}><label><span>Search users</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Name, email, or username" /></label><label><span>Role</span><select value={role} onChange={(event) => setRole(event.target.value)}><option value="">All roles</option><option value="client">Client</option><option value="admin">Admin</option><option value="yard_admin">Yard admin</option></select></label><button className="button button-primary"><Search size={16} /> Filter</button></form><section className="admin-panel"><DataTable headings={['Name', 'Username', 'Email', 'Company', 'Role', 'Status', 'Actions']} rows={users.data.map((user) => [user.name, user.username ?? '—', user.email, user.company_name ?? '—', user.role.replace('_', ' '), user.is_active ? 'Active' : 'Inactive', <span className="admin-row-actions" key={user.id}><Link href={`/admin/users/${user.id}/edit`} aria-label={`Edit ${user.name}`}><Pencil size={15} /></Link><button type="button" onClick={() => { if (window.confirm('Delete this user?')) router.delete(`/admin/users/${user.id}`); }} aria-label={`Delete ${user.name}`}><Trash2 size={15} /></button></span>])} /></section><Pagination data={users} /></>;
}
