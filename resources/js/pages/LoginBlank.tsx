import { Form, Head, Link, usePage } from '@inertiajs/react';
import { ArrowRight, CheckCircle2, ChevronDown, CircleAlert, Clock3, Eye, EyeOff, FileCheck2, Layers3, LoaderCircle, LogIn, Send, Upload, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import Header from '@/components/layout/Header';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';

export default function LoginBlank() {
    const [mode, setMode] = useState<'login' | 'register'>('login');
    const [showPassword, setShowPassword] = useState(false);
    const [attachments, setAttachments] = useState<File[]>([]);
    const [mobileNumber, setMobileNumber] = useState('09');
    const [companyType, setCompanyType] = useState('');
    const [username, setUsername] = useState('');
    const [usernameAvailability, setUsernameAvailability] = useState<'idle' | 'checking' | 'available' | 'taken'>('idle');
    const [companyTypeOpen, setCompanyTypeOpen] = useState(false);
    const companyTypeRef = useRef<HTMLDivElement>(null);
    const page = usePage<{ flash?: { success?: string } }>();

    useEffect(() => {
        const closeDropdown = (event: PointerEvent) => {
            if (!companyTypeRef.current?.contains(event.target as Node)) setCompanyTypeOpen(false);
        };
        document.addEventListener('pointerdown', closeDropdown);
        return () => document.removeEventListener('pointerdown', closeDropdown);
    }, []);

    useEffect(() => {
        if (page.props.flash?.success) toast.success(page.props.flash.success);
    }, [page.props.flash?.success]);

    useEffect(() => {
        if (mode !== 'register') {
            setUsernameAvailability('idle');
            return;
        }

        const value = username.trim();
        if (!/^[A-Za-z0-9_-]{3,40}$/.test(value)) {
            setUsernameAvailability('idle');
            return;
        }

        setUsernameAvailability('checking');
        const controller = new AbortController();
        const timer = window.setTimeout(async () => {
            try {
                const response = await fetch('/username-availability?username=' + encodeURIComponent(value), {
                    headers: { Accept: 'application/json' },
                    signal: controller.signal,
                });
                const result = await response.json() as { available?: boolean; valid?: boolean };
                setUsernameAvailability(result.valid && result.available ? 'available' : 'taken');
            } catch (error) {
                if ((error as DOMException).name !== 'AbortError') setUsernameAvailability('idle');
            }
        }, 450);

        return () => {
            window.clearTimeout(timer);
            controller.abort();
        };
    }, [mode, username]);

    const formatMobileNumber = (value: string) => {
        let digits = value.replace(/\D/g, '');
        if (!digits.startsWith('09')) digits = `09${digits.replace(/^0?9?/, '')}`;
        digits = digits.slice(0, 11);
        if (digits.length > 7) return `${digits.slice(0, 4)} ${digits.slice(4, 7)} ${digits.slice(7)}`;
        if (digits.length > 4) return `${digits.slice(0, 4)} ${digits.slice(4)}`;
        return digits;
    };

    return (
        <>
            <Head title="Log in" />
            <main className="apx-login-page">
                <Toaster position="top-right" />
                <div className="apx-login-backdrop" aria-hidden="true" />
                <div className="apx-login-diagonal" aria-hidden="true" />
                <Header />
                <section className={`apx-login-card${mode === 'register' ? ' is-registering' : ' is-login'}`} aria-labelledby="login-title">
                    <aside className="apx-login-info">
                        <img src="/images/home/Cargospace-Transparent-Landscape.png" alt="CARGOSPACE BOOKING" />
                        <div className="apx-login-info-kicker">CARGOSPACE BOOKING</div>
                        <h2><span>Book smarter.</span><br />Move faster.</h2>
                        <p>One connected platform for container yard scheduling, payments, and smoother operations.</p>
                        <div className="apx-login-info-points">
                            <span><Clock3 size={17} /> <b>Online yard booking</b><small>Reserve slots with confidence.</small></span>
                            <span><Layers3 size={17} /> <b>Automated queue assignment</b><small>Keep arrivals organized.</small></span>
                            <span><FileCheck2 size={17} /> <b>Connected digital records</b><small>Keep every move traceable.</small></span>
                        </div>
                    </aside>
                    <div className="apx-login-panel">
                        <div className="apx-auth-tabs" role="tablist" aria-label="Authentication options">
                            <button type="button" role="tab" aria-selected={mode === 'login'} className={mode === 'login' ? 'is-active' : ''} onClick={() => setMode('login')}>Log in</button>
                            <button type="button" role="tab" aria-selected={mode === 'register'} className={mode === 'register' ? 'is-active' : ''} onClick={() => setMode('register')}>Register</button>
                        </div>
                        <h1 id="login-title">{mode === 'login' ? 'Welcome to CARGOSPACE.' : 'Register to CARGOSPACE'}</h1>
                        <p>{mode === 'login' ? 'Log in to manage bookings, wallets, and container transactions.' : 'Submit all the details below for account approval'}</p>
                        <Form action={mode === 'login' ? '/login' : '/register'} method="post" encType="multipart/form-data" resetOnSuccess={['password', 'password_confirmation']} onError={() => toast.error(mode === 'register' ? 'Please correct the highlighted registration fields.' : 'Unable to sign in with those credentials.')}>
                        {({ processing, errors }) => (
                            <div className={`apx-login-fields${mode === 'register' ? ' apx-registration-fields' : ''}`}>
                                {mode === 'register' && (
                                    <label>
                                        <span>Company name</span>
                                        <input name="company_name" type="text" required placeholder="Registered company name" />
                                        {errors.company_name && <small>{errors.company_name}</small>}
                                    </label>
                                )}
                                {mode === 'register' && <label><span>Business address</span><textarea name="business_address" required rows={2} placeholder="Complete business address" />{errors.business_address && <small>{errors.business_address}</small>}</label>}
                                {mode === 'register' && <label><span>Company type</span><div className={`apx-select${companyTypeOpen ? ' is-open' : ''}`} ref={companyTypeRef}><button type="button" className="apx-select-trigger" aria-haspopup="listbox" aria-expanded={companyTypeOpen} onClick={() => setCompanyTypeOpen((open) => !open)}><span className={!companyType ? 'is-placeholder' : ''}>{companyType || 'Select company type'}</span><ChevronDown size={18} aria-hidden="true" /></button>{companyTypeOpen && <div className="apx-select-menu" role="listbox">{['Trucking Company', 'Broker', 'Forwarder', 'Consignee', 'Shipping Line'].map((type) => <button type="button" role="option" aria-selected={companyType === type} className={companyType === type ? 'is-selected' : ''} key={type} onClick={() => { setCompanyType(type); setCompanyTypeOpen(false); }}>{type}</button>)}</div>}<input type="hidden" name="company_type" value={companyType} required /></div>{errors.company_type && <small>{errors.company_type}</small>}</label>}
                                {mode === 'register' && <label><span>Full name</span><input name="name" type="text" required autoComplete="name" placeholder="Full name" />{errors.name && <small>{errors.name}</small>}</label>}
                                {mode === 'register' && <label><span>Email address</span><input name="email" type="email" required autoComplete="email" placeholder="company@email.com" />{errors.email && <small>{errors.email}</small>}</label>}
                                {mode === 'register' && <label><span>Username</span><div className="apx-username-field"><input name="username" type="text" required autoComplete="username" placeholder="Choose a unique username" value={username} onChange={(event) => setUsername(event.target.value)} />{usernameAvailability === 'available' && <span className="apx-username-availability available" role="status" aria-label="Username is available"><CheckCircle2 size={19} /><span className="apx-username-tooltip">Username is available.</span></span>}{usernameAvailability === 'taken' && <span className="apx-username-availability taken" role="status" aria-label="Username is already taken"><CircleAlert size={19} /><span className="apx-username-tooltip">Choose another username since it is already taken.</span></span>}</div>{errors.username && <small>{errors.username}</small>}</label>}
                                {mode === 'register' && <label><span>Position</span><input name="position" type="text" required placeholder="Job title or position" />{errors.position && <small>{errors.position}</small>}</label>}
                                {mode === 'register' && <label><span>Mobile number</span><div className="apx-phone-input-wrap"><input name="mobile_number" type="tel" inputMode="numeric" required autoComplete="tel-national" placeholder="12 345 6789" value={mobileNumber} onChange={(event) => setMobileNumber(formatMobileNumber(event.target.value))} onKeyDown={(event) => { if (event.key === 'Backspace' && mobileNumber.replace(/\D/g, '') === '09') event.preventDefault(); }} />{mobileNumber.replace(/\D/g, '') === '09' && <span className="apx-phone-hint" aria-hidden="true">00 000 0000</span>}</div>{errors.mobile_number && <small>{errors.mobile_number}</small>}</label>}
                                {mode === 'login' && <label>
                                    <span>Username or Email</span>
                                    <input name="email" type="text" required autoFocus autoComplete="username" placeholder="Enter username or email" />
                                    {errors.email && <small>{errors.email}</small>}
                                </label>}
                                <label>
                                    <span>Password</span>
                                    <div className="apx-login-password">
                                        <input name="password" type={showPassword ? 'text' : 'password'} required autoComplete="current-password" placeholder="Enter your password" />
                                        <button type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword((visible) => !visible)}>
                                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    </div>
                                    {errors.password && <small>{errors.password}</small>}
                                </label>
                                {mode === 'login' ? (
                                    <div className="apx-login-options">
                                        <label className="apx-login-remember"><input type="checkbox" name="remember" /> <span>Remember me</span></label>
                                        <Link href="/forgot-password">Forgot password?</Link>
                                    </div>
                                ) : (
                                    <label>
                                        <span>Confirm password</span>
                                        <input name="password_confirmation" type={showPassword ? 'text' : 'password'} required autoComplete="new-password" placeholder="Confirm your password" />
                                        {errors.password_confirmation && <small>{errors.password_confirmation}</small>}
                                    </label>
                                )}
                                {mode === 'register' && <label><span>Company documents <small className="apx-upload-hint">(PDF only · max 10 MB each · up to 3 files)</small></span><input className="apx-file-input" type="file" name="attachments[]" accept="application/pdf,.pdf" multiple onChange={(event) => setAttachments(Array.from(event.target.files ?? []).slice(0, 3))} />{attachments.length > 0 && <div className="apx-upload-list">{attachments.map((file, index) => <span key={`${file.name}-${index}`}><Upload size={14} />{file.name}<button type="button" aria-label={`Remove ${file.name}`} onClick={() => setAttachments((current) => current.filter((_, fileIndex) => fileIndex !== index))}><X size={14} /></button></span>)}</div>}{errors.attachments && <small>{errors.attachments}</small>}{errors['attachments.0'] && <small>{errors['attachments.0']}</small>}</label>}
                                <button className="apx-login-submit" type="submit" disabled={processing || usernameAvailability === 'taken' || usernameAvailability === 'checking'}>
                                    {processing ? <LoaderCircle className="apx-submit-spinner" size={17} /> : (mode === 'login' ? <LogIn size={17} /> : <Send size={17} />)} {processing ? (mode === 'login' ? 'Signing in...' : 'Submitting registration...') : (mode === 'login' ? 'Log in' : 'Submit Registration')}
                                </button>
                                <div className="apx-auth-divider"><span>or continue with</span></div>
                                <button className="apx-google-button" type="button" onClick={() => { window.location.href = '/auth/google'; }}>
                                    <svg className="apx-google-mark" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
                                        <path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.8 6.1-15Z" />
                                        <path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.6-5.1c-1.8 1.2-4 1.9-6.9 1.9-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20 20 0 0 0 24 44Z" />
                                        <path fill="#FBBC05" d="M12.6 27.6a12 12 0 0 1 0-7.2v-5.3H5.8a20 20 0 0 0 0 17.8l6.8-5.3Z" />
                                        <path fill="#EA4335" d="M24 12c3 0 5.7 1 7.8 3.1l5.9-5.9A19.7 19.7 0 0 0 24 4 20 20 0 0 0 5.8 15.1l6.8 5.3C14.2 15.6 18.7 12 24 12Z" />
                                    </svg>
                                    Continue with Google
                                </button>
                            </div>
                        )}
                        </Form>
                        <p className="apx-account-switch">
                            {mode === 'login' ? (
                                <>No company account yet? <button type="button" onClick={() => setMode('register')}>Register Here</button></>
                            ) : (
                                <>Already have an account? <button type="button" onClick={() => setMode('login')}>Login Here</button></>
                            )}
                        </p>
                    </div>
                </section>
            </main>
        </>
    );
}
