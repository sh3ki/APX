import { Link } from '@inertiajs/react';
import { ArrowRight, CalendarDays, Mail, MapPin, Phone, PhoneCall, Smartphone } from 'lucide-react';
import type { Company } from '@/types/apx';

export default function Footer({ company = {} }: { company?: Company }) {
    return (
        <footer className="site-footer" id="footer">
            <div className="footer-main landing-footer-main container">
                <div className="footer-brand">
                    <div className="footer-brand-top">
                        <Link
                            href="/"
                            className="footer-logo-tile"
                            aria-label="CARGOSPACE BOOKING home"
                        >
                            <img
                                src="/images/home/Refined%20CARGOSPACE%20logo%20in%20royal%20blue.png"
                                alt="CARGOSPACE BOOKING icon"
                                width="108"
                                height="72"
                            />
                        </Link>
                        <strong className="footer-brand-tagline">
                            <span>Book smarter.</span>
                            <span>Move faster.</span>
                        </strong>
                    </div>
                    <p>
                        Container yard scheduling, movement, and
                        safekeeping—coordinated with purpose, all in one platform.
                    </p>
                </div>
                <nav
                    className="footer-column landing-footer-nav"
                    aria-label="Page sections"
                >
                    <h2>Explore CARGOSPACE</h2>
                    <div className="footer-explore-col">
                        <a href="/#home">Home</a>
                        <a href="/#about">About</a>
                        <a href="/#services">Services</a>
                        <a href="/#benefits">Benefits</a>
                    </div>
                    <div className="footer-explore-col">
                        <a href="/#how-it-works">How It Works</a>
                        <a href="/#contact">Contact</a>
                        <Link className="footer-book-link" href="/login">
                            <CalendarDays size={15} /> Book Now
                        </Link>
                    </div>
                </nav>
                <div className="footer-column footer-contact">
                    <h2>Contact CARGOSPACE</h2>
                    <a href="mailto:cargospacebooking@gmail.com">
                        <Mail size={14} /> cargospacebooking@gmail.com
                    </a>
                    <a href="mailto:info@cargospacebooking.com">
                        <Mail size={14} /> info@cargospacebooking.com
                    </a>
                    <a href="tel:09123456879">
                        <Smartphone size={14} /> 09123456879
                    </a>
                    <a href="tel:1234567">
                        <PhoneCall size={14} /> 123-4567
                    </a>
                    <a href="https://www.facebook.com/cargospacebooking" target="_blank" rel="noreferrer">
                        <svg className="apx-facebook-icon" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M14 8h3V4h-3c-3.3 0-5 1.8-5 5v3H6v4h3v6h4v-6h3.2l.8-4H13V9c0-.7.3-1 1-1Z" />
                        </svg>
                        Facebook
                    </a>
                </div>
                <div className="footer-column footer-visit">
                    <h2>Visit Us</h2>
                    <a href="https://maps.app.goo.gl/uhWCzdsJyzPTsnRv7" target="_blank" rel="noreferrer">
                        <MapPin size={18} /> Front of Toyota Phils beside Daystar Industrial, Pulong, Brgy. Sta. Cruz, Sta. Rosa, Laguna
                    </a>
                    <a className="footer-location-link" href="https://maps.app.goo.gl/uhWCzdsJyzPTsnRv7" target="_blank" rel="noreferrer">
                        View on Google Maps <ArrowRight size={14} />
                    </a>
                </div>
            </div>
            <div className="footer-bottom container">
                <span>
                    © {new Date().getFullYear()} CARGOSPACE BOOKING. All
                    rights reserved.
                </span>
                <div>
                    <a href="/privacy-policy" target="_blank" rel="noreferrer">Privacy Policy</a>
                    <i aria-hidden="true" />
                    <a href="/terms-of-use" target="_blank" rel="noreferrer">Terms of Use</a>
                </div>
            </div>
        </footer>
    );
}
