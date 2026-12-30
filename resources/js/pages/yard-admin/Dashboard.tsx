import { Head, Link, router } from '@inertiajs/react';
import { CalendarClock, LayoutDashboard, LogOut, Settings, Warehouse } from 'lucide-react';

export default function Dashboard({ yard }: { yard: { name: string; code: string } }) {
    return (
        <div className="yard-admin-shell">
            <Head title={`${yard.name} Dashboard`} />
            <aside className="yard-admin-sidebar"><Link href="/dashboard" className="yard-admin-logo"><img src="/images/home/APX%20Logistics%20transparent%20logo.png" alt="APX Systems Logistics" /></Link><span className="yard-admin-eyebrow">YARD ADMIN PORTAL</span><div className="yard-admin-yard"><Warehouse size={18} /><div><strong>{yard.name}</strong><small>{yard.code}</small></div></div><nav><Link className="active" href={`/${yard.code}/dashboard`}><LayoutDashboard size={18} /> Dashboard</Link><Link href={`/${yard.code}/dashboard`}><CalendarClock size={18} /> Booking slots</Link><Link href={`/${yard.code}/dashboard`}><Settings size={18} /> Yard settings</Link></nav><button className="yard-admin-logout" onClick={() => router.post('/logout')}><LogOut size={17} /> Logout</button></aside>
            <div className="yard-admin-main"><header><span>{yard.name}</span><Link href="/dashboard">Back to client portal</Link></header><main aria-label="Yard administrator dashboard" /></div>
        </div>
    );
}
