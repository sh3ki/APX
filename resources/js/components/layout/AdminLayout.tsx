import { Link, router, usePage } from '@inertiajs/react';
import { useEffect } from 'react';
import { toast } from 'sonner';
import {
    ClipboardList,
    LayoutDashboard,
    Mail,
    UserCheck,
    Users,
    Settings,
    Wrench,
    Warehouse,
} from 'lucide-react';
import type { ReactNode } from 'react';
import type { SharedPageProps } from '@/types/apx';
import { Toaster } from '@/components/ui/sonner';

const links = [
    ['/admin/dashboard', 'Dashboard', LayoutDashboard],
    ['/admin/bookings', 'Bookings', ClipboardList],
    ['/admin/inquiries', 'Inquiries', Mail],
    ['/admin/users', 'Users', Users],
    ['/admin/registrations', 'Registrations', UserCheck],
    ['/admin/container-yards', 'Container yards', Warehouse],
    ['/admin/services', 'Services', Wrench],
    ['/admin/settings', 'Settings', Settings],
] as const;

export default function AdminLayout({ children }: { children: ReactNode }) {
    const page = usePage<SharedPageProps & { errors?: Record<string, string | string[]> }>();
    const user = page.props.auth?.user;
    const flashSuccess = page.props.flash?.success;
    const errors = page.props.errors ?? {};

    useEffect(() => {
        if (flashSuccess) toast.success(flashSuccess);
    }, [flashSuccess]);

    useEffect(() => {
        const messages = Object.values(errors).flatMap((message) => Array.isArray(message) ? message : [message]).filter(Boolean);
        if (messages.length) toast.error(messages[0]);
    }, [errors]);

    return (
        <>
            <Toaster position="top-right" />
            <div className="yard-admin-shell">
                <aside className="yard-admin-sidebar">
                    <Link href="/" className="yard-admin-logo">
                        <img
                            src="/images/home/Refined%20CARGOSPACE%20logo%20in%20royal%20blue.png"
                            alt="CARGOSPACE BOOKING"
                        />
                    </Link>
                    <span className="yard-admin-eyebrow">OPERATIONS PORTAL</span>
                    <div className="yard-admin-yard"><Warehouse size={18} /><div><strong>CARGOSPACE BOOKING</strong><small>ADMINISTRATOR</small></div></div>
                    <nav aria-label="Administration">
                        {links.map(([href, label, Icon]) => (
                            <Link
                                key={href}
                                href={href}
                                className={page.url.startsWith(href) ? 'active' : ''}
                            >
                                <Icon size={18} />
                                {label}
                            </Link>
                        ))}
                    </nav>
                    <button className="yard-admin-logout" onClick={() => router.post('/admin/logout')}>Sign out</button>
                </aside>
                <div className="yard-admin-main">
                    <header>
                        <span>CARGOSPACE BOOKING</span>
                        <div className="yard-admin-header-user">{user?.profile_picture_path ? <img src={'/' + user.profile_picture_path} alt="" /> : <span className="yard-admin-header-avatar">{(user?.name ?? 'A').charAt(0).toUpperCase()}</span>}<div><strong>{user?.name ?? 'Administrator'}</strong><small>@{user?.username ?? 'administrator'}</small></div></div>
                    </header>
                    <main className="admin-content">
                        {children}
                    </main>
                </div>
            </div>
        </>
    );
}
