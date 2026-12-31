import { Head, router, useForm } from '@inertiajs/react';
import { Edit3, Plus, Trash2, Truck, X } from 'lucide-react';
import { useState } from 'react';
import AdminModal from '@/components/shared/AdminModal';
import YardAdminLayout from '@/components/layout/YardAdminLayout';
import { DataTable } from '@/pages/admin/Dashboard';

type Yard = { id: number; name: string; code: string };
type ShippingLine = { id: number; name: string; code: string; description?: string | null; is_active: boolean };

function ShippingLineModal({ yard, selected, open, onClose }: { yard: Yard; selected: ShippingLine | null; open: boolean; onClose: () => void }) {
    const editing = Boolean(selected);
    const form = useForm({ name: selected?.name ?? '', code: selected?.code ?? '', description: selected?.description ?? '', is_active: selected?.is_active ?? true });
    const submit = (event: React.FormEvent) => {
        event.preventDefault();
        const options = { onSuccess: onClose, preserveScroll: true };
        if (selected) form.patch('/' + yard.code + '/shipping-lines/' + selected.id, options);
        else form.post('/' + yard.code + '/shipping-lines', options);
    };
    return (
        <AdminModal open={open} onOpenChange={(value) => !value && onClose()} eyebrow="SHIPPING LINES" title={editing ? 'Edit shipping line' : 'Add shipping line'} description={editing ? 'Update shipping-line details.' : 'Create a shipping line for this container yard.'}>
            <form className="admin-modal-form" onSubmit={submit}>
                <div className="admin-modal-form-grid">
                    <label>Name<input required value={form.data.name} onChange={(event) => form.setData('name', event.target.value)} /></label>
                    <label>Code<input required value={form.data.code} onChange={(event) => form.setData('code', event.target.value.toUpperCase())} /></label>
                    <label className="admin-modal-form-full">Description<textarea value={form.data.description} onChange={(event) => form.setData('description', event.target.value)} rows={3} /></label>
                </div>
                <label className="admin-checkbox"><input type="checkbox" checked={form.data.is_active} onChange={(event) => form.setData('is_active', event.target.checked)} /> Active shipping line</label>
                {Object.values(form.errors).map((error) => <small className="admin-form-error" key={error}>{error}</small>)}
                <div className="admin-modal-actions"><button type="button" className="button admin-modal-cancel" onClick={onClose}><X size={15} /> Cancel</button><button className="button button-primary" disabled={form.processing}>{form.processing ? 'Saving…' : editing ? 'Save changes' : 'Add shipping line'}</button></div>
            </form>
        </AdminModal>
    );
}

export default function ShippingLines({ yard, shippingLines }: { yard: Yard; shippingLines: ShippingLine[] }) {
    const [selected, setSelected] = useState<ShippingLine | null>(null);
    const [adding, setAdding] = useState(false);
    const close = () => { setSelected(null); setAdding(false); };
    const rows = shippingLines.map((line) => [
        <strong key="name">{line.name}</strong>,
        line.code,
        line.description || '—',
        <span className={'admin-status-badge ' + (line.is_active ? '' : 'inactive')} key="status">{line.is_active ? 'Active' : 'Inactive'}</span>,
        <span className="admin-row-actions" key="actions"><button type="button" onClick={() => setSelected(line)} aria-label={'Edit ' + line.name}><Edit3 size={15} /></button><button type="button" className="delete" onClick={() => { if (window.confirm('Delete ' + line.name + '? This cannot be undone.')) router.delete('/' + yard.code + '/shipping-lines/' + line.id); }} aria-label={'Delete ' + line.name}><Trash2 size={15} /></button></span>,
    ]);
    return (
        <YardAdminLayout yard={yard} active="shipping-lines">
            <Head title="Shipping lines" />
            <main className="admin-content yard-admin-page">
                <div className="admin-page-heading"><div><span><Truck size={14} /> YARD MANAGEMENT</span><h1>Shipping lines</h1><p>Manage shipping lines available for this container yard.</p></div><button className="button button-primary" type="button" onClick={() => setAdding(true)}><Plus size={16} /> Add shipping line</button></div>
                <section className="admin-panel"><DataTable headings={['Name', 'Code', 'Description', 'Status', 'Actions']} rows={rows} /></section>
                <ShippingLineModal key={(selected?.id ?? 'new') + '-' + adding} yard={yard} selected={adding ? null : selected} open={adding || selected !== null} onClose={close} />
            </main>
        </YardAdminLayout>
    );
}
