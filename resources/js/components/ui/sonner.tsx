import { useFlashToast } from '@/hooks/use-flash-toast';
import { AlertTriangle, CheckCircle2, Info, XCircle } from 'lucide-react';
import { Toaster as Sonner, type ToasterProps } from 'sonner';

function Toaster({ ...props }: ToasterProps) {
    useFlashToast();

    return (
        <Sonner
            // Toasts stay light so the message remains black and readable in
            // browsers that apply a dark system theme (including Brave).
            theme="light"
            className="toaster group"
            position="top-right"
            icons={{
                success: <CheckCircle2 className="apx-toast-icon apx-toast-icon-success" size={19} strokeWidth={2.25} />,
                error: <XCircle className="apx-toast-icon apx-toast-icon-error" size={19} strokeWidth={2.25} />,
                warning: <AlertTriangle className="apx-toast-icon apx-toast-icon-warning" size={19} strokeWidth={2.25} />,
                info: <Info className="apx-toast-icon apx-toast-icon-info" size={19} strokeWidth={2.25} />,
            }}
            style={
                {
                    '--normal-bg': '#ffffff',
                    '--normal-text': '#111827',
                    '--normal-border': '#d7e1ee',
                    zIndex: 2147483647,
                } as React.CSSProperties
            }
            {...props}
        />
    );
}

export { Toaster };
