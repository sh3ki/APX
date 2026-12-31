import type { ReactNode } from 'react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';

export default function AdminModal({
    open,
    onOpenChange,
    eyebrow,
    title,
    description,
    children,
    wide = false,
}: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    eyebrow: string;
    title: string;
    description?: string;
    children: ReactNode;
    wide?: boolean;
}) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className={'admin-modal-content' + (wide ? ' admin-modal-wide' : '')}>
                <DialogHeader className="admin-modal-header">
                    <span>{eyebrow}</span>
                    <DialogTitle>{title}</DialogTitle>
                    {description && <DialogDescription>{description}</DialogDescription>}
                </DialogHeader>
                {children}
            </DialogContent>
        </Dialog>
    );
}
