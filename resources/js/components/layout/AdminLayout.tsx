import { Link, router, usePage } from '@inertiajs/react';
import {
    ClipboardList,
    LayoutDashboard,
    Mail,
    UserCheck,
    Users,
    Settings,
    Wrench,
} from 'lucide-react';
import type { ReactNode } from 'react';
import type { SharedPageProps } from '@/types/apx';

const links = [
    ['/admin/dashboard', 'Dashboard', LayoutDashboard],
    ['/admin/bookings', 'Bookings', ClipboardList],
    ['/admin/inquiries', 'Inquiries', Mail],
    ['/admin/users', 'Users', Users],
    ['/admin/registrations', 'Registrations', UserCheck],
    ['/admin/services', 'Services', Wrench],
    ['/admin/settings', 'Settings', Settings],
] as const;

export default function AdminLayout({ children }: { children: ReactNode }) {
    const page = usePage<SharedPageProps>();
    const user = page.props.auth?.user;
    return (
        <div className="admin-shell">
            <aside className="admin-sidebar">
                <Link href="/" className="footer-logo-tile admin-logo">
                    <img
                        src="/images/branding/apx%20logo.png"
                        alt="APX Systems Logistics"
                    />
                </Link>
                <p className="admin-eyebrow">OPERATIONS PORTAL</p>
                <nav aria-label="Administration">
                    {links.map(([href, label, Icon]) => (
                        <Link
                            key={href}
                            href={href}
                            className={
                                page.url.startsWith(href)
                                    ? 'admin-nav-link active'
                                    : 'admin-nav-link'
                            }
                        >
                            <Icon size={18} />
                            {label}
                        </Link>
                    ))}
                </nav>
                <div className="admin-sidebar-bottom">
                    <span>{user?.name ?? 'Administrator'}</span>
                    <button onClick={() => router.post('/admin/logout')}>
                        Sign out
                    </button>
                </div>
            </aside>
            <div className="admin-main">
                <header className="admin-topbar">
                    <span>APX Systems Logistics</span>
                    <span>{user?.email}</span>
                </header>
                <main className="admin-content">
                    {page.props.flash?.success && (
                        <div className="admin-flash" role="status">
                            {page.props.flash.success}
                        </div>
                    )}
                    {children}
                </main>
            </div>
        </div>
    );
}
