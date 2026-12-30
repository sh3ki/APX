import { LogOut, X } from 'lucide-react';
import { createPortal } from 'react-dom';

export default function ConfirmModal({ open, title, message, confirmLabel = 'Confirm', onConfirm, onCancel }: { open: boolean; title: string; message: string; confirmLabel?: string; onConfirm: () => void; onCancel: () => void }) {
    if (!open) return null;
    return createPortal(<div className="apx-confirm-backdrop"><section className="apx-confirm-modal" role="alertdialog" aria-modal="true"><button className="apx-confirm-close" type="button" onClick={onCancel} aria-label="Close"><X size={19} /></button><div className="apx-confirm-title"><div className="apx-confirm-icon"><LogOut size={22} /></div><h2>{title}</h2></div><p>{message}</p><div className="apx-confirm-actions"><button type="button" className="apx-confirm-cancel" onClick={onCancel}>Cancel</button><button type="button" className="apx-confirm-primary" onClick={onConfirm}><LogOut size={16} /> {confirmLabel}</button></div></section></div>, document.body);
}
