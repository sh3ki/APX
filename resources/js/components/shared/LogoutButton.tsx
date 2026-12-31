import { router } from '@inertiajs/react';
import { LogOut } from 'lucide-react';
import { useState } from 'react';
import ConfirmModal from './ConfirmModal';

export default function LogoutButton() {
    const [open, setOpen] = useState(false);
    return <><button className="client-dashboard-logout" onClick={() => setOpen(true)}><LogOut size={17} /> Logout</button><ConfirmModal open={open} title="Log out of CARGOSPACE?" message="You will be returned to the login page." confirmLabel="Log out" onCancel={() => setOpen(false)} onConfirm={() => router.post('/logout', {}, { onFinish: () => window.location.assign('/login') })} /></>;
}
