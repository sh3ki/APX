import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { CalendarPlus, ClipboardList, Upload, UserRound, WalletCards } from 'lucide-react';
import { useState } from 'react';
import LogoutButton from '@/components/shared/LogoutButton';

type ProfileUser = { name?: string; email?: string; username?: string; company_name?: string; business_address?: string; company_type?: string; contact_person?: string; position?: string; mobile_number?: string; role?: string; registration_status?: string; profile_picture_path?: string | null };

export default function MyAccount() {
    const user = usePage<{ auth?: { user?: ProfileUser } }>().props.auth?.user ?? {};
    const [picture, setPicture] = useState<File | null>(null);
    const form = useForm({ name: user.name ?? '', email: user.email ?? '', profile_picture: null as File | null });
    const detail = (label: string, value?: string, full = false) => <div className={full ? 'full' : undefined}><small>{label}</small><strong>{value || '—'}</strong></div>;
    return <div className="apx-client-dashboard apx-profile-page">
        <Head title="My Account" />
        <header className="client-dashboard-nav"><Link href="/my-bookings" className="client-dashboard-brand"><img src="/images/home/Refined%20CARGOSPACE%20logo%20in%20royal%20blue.png" alt="CARGOSPACE BOOKING" /></Link><nav><Link className="client-dashboard-book" href="/my-bookings"><CalendarPlus size={17} /> Create new booking</Link><Link href="/my-bookings"><ClipboardList size={17} /> My bookings</Link><Link href="/my-wallet"><WalletCards size={17} /> My wallet</Link><Link className="client-dashboard-nav-active" href="/my-account"><UserRound size={17} /> My Account</Link><LogoutButton /></nav></header>
        <main className="client-dashboard-content"><section className="client-dashboard-panel apx-profile-card"><div className="apx-profile-heading"><div><span>ACCOUNT PROFILE</span><h1>My Account</h1><p>View and update your CARGOSPACE account information.</p></div>{user.profile_picture_path && <img className="apx-profile-picture" src={`/${user.profile_picture_path}`} alt={user.name ?? 'Profile'} />}</div><div className="apx-profile-details">{detail('Full name', user.name)}{detail('Username', user.username)}{detail('Email address', user.email)}{detail('Mobile number', user.mobile_number)}{detail('Company name', user.company_name)}{detail('Company type', user.company_type)}{detail('Business address', user.business_address, true)}{detail('Contact person', user.contact_person)}{detail('Position', user.position)}{detail('Account role', user.role || 'client')}{detail('Registration status', user.registration_status)}</div><hr /><h2>Update profile</h2><form onSubmit={(event) => { event.preventDefault(); form.patch('/my-account', { forceFormData: true }); }} className="apx-profile-form"><label>Full name<input value={form.data.name} onChange={(event) => form.setData('name', event.target.value)} /></label><label>Email address<input type="email" value={form.data.email} onChange={(event) => form.setData('email', event.target.value)} /></label><label className="apx-profile-upload">Profile picture<input type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => { const file = event.target.files?.[0] ?? null; setPicture(file); form.setData('profile_picture', file); }} /><span><Upload size={16} /> {picture?.name ?? 'Choose an image'}</span></label><button className="client-dashboard-book" disabled={form.processing} type="submit">{form.processing ? 'Saving…' : 'Save profile'}</button></form></section></main>
    </div>;
}
