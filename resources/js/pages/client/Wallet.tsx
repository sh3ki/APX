import { Head, Link } from '@inertiajs/react';
import { CalendarPlus, ClipboardList, UserRound, WalletCards } from 'lucide-react';
import LogoutButton from '@/components/shared/LogoutButton';

export default function Wallet({ wallet }: { wallet: { balance: string | number; currency: string } }) {
    return <div className="apx-client-dashboard apx-wallet-page">
        <Head title="My Wallet" />
        <header className="client-dashboard-nav"><Link href="/my-bookings" className="client-dashboard-brand"><img src="/images/home/Refined%20CARGOSPACE%20logo%20in%20royal%20blue.png" alt="CARGOSPACE BOOKING" /></Link><nav><Link className="client-dashboard-book" href="/my-bookings"><CalendarPlus size={17} /> Create new booking</Link><Link href="/my-bookings"><ClipboardList size={17} /> My bookings</Link><Link className="client-dashboard-nav-active" href="/my-wallet"><WalletCards size={17} /> My wallet</Link><Link href="/my-account"><UserRound size={17} /> My Account</Link><LogoutButton /></nav></header>
        <main className="client-dashboard-content"><section className="client-dashboard-panel apx-wallet-card"><span>ACCOUNT WALLET</span><h1>My wallet</h1><p>Your available balance for CARGOSPACE yard transactions.</p><div className="apx-wallet-balance"><WalletCards size={30} /><div><small>{wallet.currency}</small><strong>{Number(wallet.balance).toLocaleString('en-PH', { minimumFractionDigits: 2 })}</strong></div></div><p className="apx-wallet-note">Wallet activity and transaction history will appear here as your account is used.</p></section></main>
    </div>;
}
