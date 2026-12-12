import { Link } from '@inertiajs/react';
import { Mail, MapPin, Phone } from 'lucide-react';
import type { Company } from '@/types/apx';

export default function Footer({ company = {} }: { company?: Company }) {
    return (
        <footer className="site-footer" id="contact">
            <div className="footer-main landing-footer-main container">
                <div className="footer-brand">
                    <Link
                        href="/"
                        className="footer-logo-tile"
                        aria-label="APX Systems Logistics home"
                    >
                        <img
                            src="/images/branding/APX%20Infinity%20Truck%20Logo%20Icon.png"
                            alt="APX Systems Logistics icon"
                            width="108"
                            height="72"
                        />
                    </Link>
                    <p>
                        Container yard scheduling, movement, and
                        safekeeping—coordinated with purpose.
                    </p>
                </div>
                <nav
                    className="footer-column landing-footer-nav"
                    aria-label="Page sections"
                >
                    <h2>Explore APX</h2>
                    <a href="/#home">Home</a>
                    <a href="/#about">About</a>
                    <a href="/#benefits">Benefits</a>
                    <a href="/#services">Services</a>
                    <a href="/#how-it-works">How It Works</a>
                    <a href="/#features">Features</a>
                    <a href="/#contact">Contact</a>
                </nav>
                <div className="footer-column footer-contact">
                    <h2>APX Systems Logistics</h2>
                    {company.contact_email && (
                        <a href={`mailto:${company.contact_email}`}>
                            <Mail size={14} /> {company.contact_email}
                        </a>
                    )}
                    {company.contact_phone && (
                        <a href={`tel:${company.contact_phone}`}>
                            <Phone size={14} /> {company.contact_phone}
                        </a>
                    )}
                    {(company.office_address || company.yard_address) && (
                        <span>
                            <MapPin size={14} />{' '}
                            {company.office_address || company.yard_address}
                        </span>
                    )}
                </div>
            </div>
            <div className="footer-bottom container">
                <span>
                    © {new Date().getFullYear()} APX Systems Logistics. All
                    rights reserved.
                </span>
                <div>
                    <Link href="/privacy-policy">Privacy Policy</Link>
                    <i aria-hidden="true" />
                    <Link href="/terms-of-use">Terms of Use</Link>
                </div>
            </div>
        </footer>
    );
}
