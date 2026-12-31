import { Head, router, useForm } from '@inertiajs/react';
import { Edit3, Plus, Search, Trash2, Warehouse, X } from 'lucide-react';
import { useState } from 'react';
import AdminModal from '@/components/shared/AdminModal';
import { DataTable } from '@/pages/admin/Dashboard';
import { Pagination } from '@/pages/admin/Bookings';
import type { Paginated } from '@/types/admin';

type ContainerYard = { id: number; name: string; code: string; description?: string; is_active: boolean };
type YardFormValues = { name: string; code: string; description: string; is_active: boolean };

function YardModal({ yard, open, onOpenChange }: { yard: ContainerYard | null; open: boolean; onOpenChange: (open: boolean) => void }) {
    const editing = Boolean(yard);
    const form = useForm<YardFormValues>({ name: yard?.name ?? '', code: yard?.code ?? '', description: yard?.description ?? '', is_active: yard?.is_active ?? true });
    const submit = (event: React.FormEvent) => {
        event.preventDefault();
        const options = { onSuccess: () => onOpenChange(false), preserveScroll: true };
        if (yard) form.patch('/admin/container-yards/' + yard.id, options);
        else form.post('/admin/container-yards', options);
    };
    return (
        <AdminModal open={open} onOpenChange={onOpenChange} eyebrow="YARD MANAGEMENT" title={editing ? 'Edit container yard' : 'Add container yard'} description={editing ? 'Update the yard details and availability.' : 'Add a container yard to the CARGOSPACE operations network.'}>
            <form className="admin-modal-form" onSubmit={submit}>
                <div className="admin-modal-form-grid">
                    <label>Yard name<input required value={form.data.name} onChange={(event) => form.setData('name', event.target.value)} placeholder="Container yard name" /></label>
                    <label>Yard code<input required value={form.data.code} onChange={(event) => form.setData('code', event.target.value.toUpperCase())} placeholder="Unique yard code" /></label>
                </div>
                <label>Description<textarea rows={4} value={form.data.description} onChange={(event) => form.setData('description', event.target.value)} placeholder="Optional yard description" /></label>
                <label className="admin-checkbox"><input type="checkbox" checked={form.data.is_active} onChange={(event) => form.setData('is_active', event.target.checked)} /> Active yard</label>
                {Object.values(form.errors).map((error) => <small className="admin-form-error" key={error}>{error}</small>)}
                <div className="admin-modal-actions"><button type="button" className="button admin-modal-cancel" onClick={() => onOpenChange(false)}><X size={15} /> Cancel</button><button className="button button-primary" disabled={form.processing}>{form.processing ? 'Saving…' : editing ? 'Save changes' : 'Add yard'}</button></div>
            </form>
        </AdminModal>
    );
}

export default function ContainerYards({ yards, filters }: { yards: Paginated<ContainerYard>; filters: { search?: string } }) {
    const [search, setSearch] = useState(filters.search ?? '');
    const [selected, setSelected] = useState<ContainerYard | null>(null);
    const filter = (event: React.FormEvent) => { event.preventDefault(); router.get('/admin/container-yards', { search }, { preserveState: true }); };
    const closeModal = () => setSelected(null);
    return (
        <>
            <Head title="Container Yards" />
            <div className="admin-page-heading"><div><span><Warehouse size={14} /> YARD MANAGEMENT</span><h1>Container yards</h1><p>Manage the container yards available for CARGOSPACE operations and bookings.</p></div><button className="button button-primary" type="button" onClick={() => setSelected({ id: 0, name: '', code: '', description: '', is_active: true })}><Plus size={16} /> Add container yard</button></div>
            <form className="admin-filters" onSubmit={filter}><label><span>Search yards</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Yard name or code" /></label><button className="button button-primary"><Search size={16} /> Filter</button></form>
            <section className="admin-panel"><DataTable headings={['Yard name', 'Code', 'Description', 'Status', 'Actions']} rows={yards.data.map((yard) => [<button className="admin-table-link" type="button" key="name" onClick={() => setSelected(yard)}>{yard.name}</button>, yard.code, yard.description || '—', yard.is_active ? 'Active' : 'Inactive', <span className="admin-row-actions" key="actions"><button type="button" onClick={() => setSelected(yard)} aria-label={'Edit ' + yard.name}><Edit3 size={15} /></button><button type="button" className="delete" onClick={() => { if (window.confirm('Delete ' + yard.name + '? This cannot be undone.')) router.delete('/admin/container-yards/' + yard.id); }} aria-label={'Delete ' + yard.name}><Trash2 size={15} /></button></span>])} /></section>
            <Pagination data={yards} />
            <YardModal key={selected?.id ?? 'closed'} yard={selected?.id ? selected : null} open={Boolean(selected)} onOpenChange={(open) => !open && closeModal()} />
        </>
    );
}
