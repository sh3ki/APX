import { Form, Head, Link } from '@inertiajs/react';
import { ArrowLeft, Clock3, FileCheck2, Layers3, Mail } from 'lucide-react';
import Header from '@/components/layout/Header';

export default function ForgotPassword({ status }: { status?: string }) {
    return (
        <>
            <Head title="Forgot password" />
            <main className="apx-login-page">
                <div className="apx-login-backdrop" aria-hidden="true" />
                <div className="apx-login-diagonal" aria-hidden="true" />
                <Header />
                <section className="apx-login-card apx-recovery-card" aria-labelledby="recovery-title">
                    <aside className="apx-login-info">
                        <img src="/images/home/APX%20Logistics%20transparent%20logo.png" alt="APX Systems Logistics" />
                        <div className="apx-login-info-kicker">APX SYSTEMS LOGISTICS</div>
                        <h2><span>Book smarter.</span><br />Move faster.</h2>
                        <p>One connected platform for container yard scheduling, payments, and smoother operations.</p>
                        <div className="apx-login-info-points">
                            <span><Clock3 size={17} /> <b>Online yard booking</b><small>Reserve slots with confidence.</small></span>
                            <span><Layers3 size={17} /> <b>Automated queue assignment</b><small>Keep arrivals organized.</small></span>
                            <span><FileCheck2 size={17} /> <b>Connected digital records</b><small>Keep every move traceable.</small></span>
                        </div>
                    </aside>
                    <div className="apx-login-panel apx-recovery-panel">
                        <div className="apx-login-kicker">ACCOUNT RECOVERY</div>
                        <h1 id="recovery-title">Forgot password?</h1>
                        <p>Enter the email address linked to your APX account and we’ll send you a reset link.</p>
                        {status && <div className="apx-recovery-status" role="status">{status}</div>}
                        <Form action="/forgot-password" method="post">
                            {({ processing, errors }) => (
                                <div className="apx-login-fields">
                                    <label>
                                        <span>Email address</span>
                                        <div className="apx-recovery-email"><Mail size={17} aria-hidden="true" /><input name="email" type="email" required autoComplete="email" autoFocus placeholder="company@email.com" /></div>
                                        {errors.email && <small>{errors.email}</small>}
                                    </label>
                                    <button className="apx-login-submit" type="submit" disabled={processing}>
                                        {processing ? 'Sending reset link…' : 'Email password reset link'}
                                    </button>
                                    <Link className="apx-recovery-back" href="/login"><ArrowLeft size={16} /> Back to log in</Link>
                                </div>
                            )}
                        </Form>
                    </div>
                </section>
            </main>
        </>
    );
}
