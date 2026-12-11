import { CheckCircle2 } from 'lucide-react';
import type { ReactNode } from 'react';

export default function SuccessNotice({
    title,
    children,
}: {
    title: string;
    children: ReactNode;
}) {
    return (
        <div className="success-notice" role="status" aria-live="polite">
            <CheckCircle2 size={25} />
            <div>
                <h2>{title}</h2>
                <div>{children}</div>
            </div>
        </div>
    );
}
