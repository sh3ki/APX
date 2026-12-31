import { Link } from '@inertiajs/react';
import PublicLayout from '@/components/layout/PublicLayout';
import PageHero from '@/components/shared/PageHero';
import SectionLabel from '@/components/shared/SectionLabel';
import Seo from '@/components/shared/Seo';
import type { Company } from '@/types/apx';

export default function Legal({
    kind,
    company,
}: {
    kind: string;
    company: Company;
}) {
    const isPrivacy = kind === 'Privacy Policy';
    return (
        <PublicLayout active="" company={company}>
            <Seo
                title={kind}
                description={`${kind} for CARGOSPACE BOOKING.`}
            />
            <PageHero
                compact
                image="/images/home/ChatGPT%20Image%20Dec%2012,%202026,%2010_34_54%20AM.png"
                label="CARGOSPACE BOOKING"
                title={kind}
                description="Information about the use of this website and submitted service requests."
                primary="Book Now"
                primaryHref="/login"
            />
            <section className="section legal-section">
                <div className="legal-copy container">
                    <SectionLabel>
                        INFORMATION FOR WEBSITE VISITORS
                    </SectionLabel>
                    <h2>
                        {isPrivacy
                            ? 'Privacy Policy — Draft for Business Review'
                            : 'Terms of Use — Draft for Business Review'}
                    </h2>
                    <p className="legal-draft-note">
                        This draft should be reviewed and finalized by CARGOSPACE
                        Systems Logistics and its legal adviser before
                        publication.
                    </p>
                    {isPrivacy ? (
                        <>
                            <h3>Information collected</h3>
                            <p>
                                When you submit a booking request or inquiry,
                                this website collects the details you enter,
                                such as your name, company, email address,
                                telephone number and service requirements. The
                                website also processes information needed to
                                protect forms from spam and maintain basic
                                security records.
                            </p>
                            <h3>How information is used</h3>
                            <p>
                                Information submitted through this website is
                                used to review and respond to service requests,
                                coordinate requested operations, and maintain
                                the related business records. It is not
                                displayed publicly.
                            </p>
                            <h3>Storage and access</h3>
                            <p>
                                Request details are stored in the website’s
                                business database. Access should be limited to
                                authorized CARGOSPACE personnel. Retention periods and
                                data-subject request procedures should be
                                confirmed by the business before launch.
                            </p>
                            <h3>Contact</h3>
                            <p>
                                For questions about information submitted
                                through this website, return to the{' '}
                                <Link href="/">CARGOSPACE homepage</Link> for current
                                company contact details.
                            </p>
                        </>
                    ) : (
                        <>
                            <h3>Service requests</h3>
                            <p>
                                Submitting a request does not create a confirmed
                                booking. Requested dates and operational
                                arrangements remain subject to review and
                                confirmation by CARGOSPACE BOOKING.
                            </p>
                            <h3>Website information</h3>
                            <p>
                                Information on this website is provided to
                                describe the container yard and logistics
                                services currently presented by CARGOSPACE. Service
                                scope, availability and operational details
                                should be confirmed with CARGOSPACE for each request.
                            </p>
                            <h3>Use of this website</h3>
                            <p>
                                Visitors must provide accurate information and
                                may not misuse this website or attempt to
                                interfere with its security or availability.
                            </p>
                            <h3>Contact</h3>
                            <p>
                                For questions about these terms, return to the{' '}
                                <Link href="/">CARGOSPACE homepage</Link> for current
                                company contact details.
                            </p>
                        </>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}
