import { Link, router, usePage } from '@inertiajs/react';
import { CalendarClock, LayoutDashboard, LogOut, Settings, Truck, Warehouse } from 'lucide-react';
import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { toast, Toaster } from 'sonner';

export default function YardAdminLayout({ yard, active, children }: { yard: { name: string; code: string }; active: 'dashboard' | 'shipping-lines'; children: ReactNode }) {
    const { auth, flash, errors } = usePage<{ auth?: { user?: { name?: string; username?: string | null; profile_picture_path?: string | null } | null }; flash?: { success?: string; error?: string; info?: string }; errors?: Record<string, string> }>().props;
    useEffect(() => {
        if (flash?.success) toast.success(flash.success);
        if (flash?.error) toast.error(flash.error);
        if (flash?.info) toast.info(flash.info);
        const firstError = errors && Object.values(errors)[0];
        if (firstError) toast.error(firstError);
    }, [flash, errors]);

    return (
        <>
        <Toaster position="top-right" />
        <div className="yard-admin-shell">
            <aside className="yard-admin-sidebar">
                <Link href="/dashboard" className="yard-admin-logo"><img src="/images/home/Refined%20CARGOSPACE%20logo%20in%20royal%20blue.png" alt="CARGOSPACE BOOKING" /></Link>
                <span className="yard-admin-eyebrow">YARD ADMIN PORTAL</span>
                <div className="yard-admin-yard"><Warehouse size={18} /><div><strong>{yard.name}</strong><small>{yard.code}</small></div></div>
                <nav>
                    <Link className={active === 'dashboard' ? 'active' : ''} href={'/' + yard.code + '/dashboard'}><LayoutDashboard size={18} /> Dashboard</Link>
                    <Link href={'/' + yard.code + '/dashboard'}><CalendarClock size={18} /> Booking slots</Link>
                    <Link className={active === 'shipping-lines' ? 'active' : ''} href={'/' + yard.code + '/shipping-lines'}><Truck size={18} /> Shipping lines</Link>
                    <Link href={'/' + yard.code + '/dashboard'}><Settings size={18} /> Yard settings</Link>
                </nav>
                <button className="yard-admin-logout" onClick={() => router.post('/logout')}><LogOut size={17} /> Logout</button>
            </aside>
            <div className="yard-admin-main"><header><span>{yard.name}</span><div className="yard-admin-header-user">{auth?.user?.profile_picture_path ? <img src={'/' + auth.user.profile_picture_path} alt="" /> : <span className="yard-admin-header-avatar">{(auth?.user?.name ?? 'A').charAt(0).toUpperCase()}</span>}<div><strong>{auth?.user?.name ?? 'Administrator'}</strong><small>@{auth?.user?.username ?? 'administrator'}</small></div></div></header>{children}</div>
        </div>
        </>
    );
}
