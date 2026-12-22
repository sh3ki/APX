import { Link } from '@inertiajs/react';
import { ArrowRight, CalendarDays, Mail, MapPin, Phone, PhoneCall, Smartphone } from 'lucide-react';
import type { Company } from '@/types/apx';

export default function Footer({ company = {} }: { company?: Company }) {
    return (
        <footer className="site-footer" id="footer">
            <div className="footer-main landing-footer-main container">
                <div className="footer-brand">
                    <Link
                        href="/"
                        className="footer-logo-tile"
                        aria-label="APX Systems Logistics home"
                    >
                        <img
                            src="/images/home/ad39ba28-abb3-4caa-9f06-5f915c541954.jpg"
                            alt="APX Systems Logistics icon"
                            width="108"
                            height="72"
                        />
                    </Link>
                    <p>
                        Container yard scheduling, movement, and
                        safekeeping—coordinated with purpose, all in one platform.
                    </p>
                    <strong className="footer-brand-tagline">Book smarter. Move faster.</strong>
                </div>
                <nav
                    className="footer-column landing-footer-nav"
                    aria-label="Page sections"
                >
                    <h2>Explore APX</h2>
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
                    <h2>Contact APX</h2>
                    <a href="mailto:apxlogistics@gmail.com">
                        <Mail size={14} /> apxlogistics@gmail.com
                    </a>
                    <a href="mailto:info@apxlogistics.com">
                        <Mail size={14} /> info@apxlogistics.com
                    </a>
                    <a href="tel:09123456879">
                        <Smartphone size={14} /> 09123456879
                    </a>
                    <a href="tel:1234567">
                        <PhoneCall size={14} /> 123-4567
                    </a>
                    <a href="https://www.facebook.com/apxlogisticsph" target="_blank" rel="noreferrer">
                        <span className="apx-facebook-icon" aria-hidden="true">f</span> Facebook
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
