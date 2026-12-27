import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { getWhatsAppEnquiryUrl, SITE_CONFIG } from '../config/siteConfig';
import type { SubmissionSummary } from '../utils/enquiry';
import { makeNavHandler, type NavigateFn } from '../components/SharedUI';

interface ThankYouViewProps {
  summary: SubmissionSummary | null;
  onNavigate: NavigateFn;
}

export const ThankYouView: React.FC<ThankYouViewProps> = ({ summary, onNavigate }) => {
  const whatsappUrl =
    SITE_CONFIG.integrations.whatsappCommunityUrl.trim() || getWhatsAppEnquiryUrl();

  return (
    <section className="section-pad">
      <div className="container ds-narrow-container">
        <div className="subpage-card thankyou-card">
          <div className="thankyou-icon-wrap" aria-hidden="true">
            <CheckCircle2 size={38} strokeWidth={2} />
          </div>
          <span className="section-kicker">Enquiry Received</span>
          <h1 className="subpage-title">
            Thank You{summary?.fullName ? `, ${summary.fullName}` : ''}!
          </h1>
          <p className="subpage-lead">
            {summary?.program
              ? `We have received your enquiry regarding ${summary.program}. Our team at ${SITE_CONFIG.brandName} will follow up with confirmed details.`
              : `We have received your enquiry. Our team at ${SITE_CONFIG.brandName} will follow up with you shortly.`}
          </p>

          {whatsappUrl && (
            <div className="thankyou-community-card">
              <h2 className="thankyou-community-title">Connect on WhatsApp</h2>
              <p className="thankyou-community-sub">
                Receive spiritual updates, upcoming live session announcements and reminders from {SITE_CONFIG.brandName}.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn thankyou-wa-btn"
              >
                <span>Open WhatsApp</span>
                <ExternalLink size={16} aria-hidden="true" />
              </a>
            </div>
          )}

          <div className="subpage-actions">
            <a
              href="/programs"
              onClick={makeNavHandler(onNavigate, '/programs')}
              className="btn btn-primary"
            >
              <span>Explore Programs</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a
              href="/"
              onClick={makeNavHandler(onNavigate, '/')}
              className="btn btn-outline-dark"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to Home</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

interface LegalViewProps {
  page: 'privacy' | 'terms' | 'refund';
  onNavigate: NavigateFn;
}

export const LegalView: React.FC<LegalViewProps> = ({ page, onNavigate }) => {
  const contactRef = SITE_CONFIG.integrations.supportEmail || 'our official contact page';

  return (
    <section className="section-pad">
      <div className="container ds-narrow-container">
        <article className="subpage-card legal-prose">
          <nav className="policy-nav-links" aria-label="Legal policies">
            <a
              href="/privacy-policy"
              className={`policy-nav-link${page === 'privacy' ? ' is-active' : ''}`}
              onClick={makeNavHandler(onNavigate, '/privacy-policy')}
            >
              Privacy Policy
            </a>
            <a
              href="/terms-and-conditions"
              className={`policy-nav-link${page === 'terms' ? ' is-active' : ''}`}
              onClick={makeNavHandler(onNavigate, '/terms-and-conditions')}
            >
              Terms &amp; Conditions
            </a>
            <a
              href="/refund-policy"
              className={`policy-nav-link${page === 'refund' ? ' is-active' : ''}`}
              onClick={makeNavHandler(onNavigate, '/refund-policy')}
            >
              Refund Policy
            </a>
          </nav>

          {page === 'privacy' && (
            <>
              <span className="section-kicker">Legal &amp; Compliance</span>
              <h1 className="subpage-title">Privacy Policy</h1>
              <p className="legal-org-line">
                <strong>Organization:</strong> {SITE_CONFIG.brandName} &middot; {SITE_CONFIG.location}
              </p>
              <h2>1. Information We Collect</h2>
              <p>
                When you submit an enquiry or program interest form on {SITE_CONFIG.brandName}, we collect the information you voluntarily provide, such as your full name, email address, mobile number, city and program of interest.
              </p>
              <h2>2. How We Use Your Information</h2>
              <p>
                Your details are used to respond to your enquiries, share confirmed batch schedules and enrollment guidance, and support your participation in live online programs. We do not sell or rent personal contact details to third parties.
              </p>
              <h2>3. Data Protection</h2>
              <p>
                We apply reasonable administrative and technical safeguards to protect personal information submitted through our website.
              </p>
              <h2>4. Contact</h2>
              <p>For privacy-related questions, please reach out via {contactRef}.</p>
            </>
          )}

          {page === 'terms' && (
            <>
              <span className="section-kicker">Program Governance</span>
              <h1 className="subpage-title">Terms and Conditions</h1>
              <p className="legal-org-line">
                <strong>Organization:</strong> {SITE_CONFIG.brandName} &middot; {SITE_CONFIG.location}
              </p>
              <h2>1. Enquiries &amp; Enrollment</h2>
              <p>
                Submitting a form on this website records an enquiry or expression of interest. Enrollment in any live masterclass, workshop or program is confirmed only after official fee verification and batch confirmation.
              </p>
              <h2>2. Educational &amp; Spiritual Nature</h2>
              <p>
                All Occult Sciences programs, workshops and modalities offered by {SITE_CONFIG.brandName} are educational and contemplative in nature. They do not replace medical, psychological, financial or legal advice and do not guarantee specific external outcomes.
              </p>
              <h2>3. Intellectual Property</h2>
              <p>
                Course materials, recordings (where provided), live session content and website assets remain the property of {SITE_CONFIG.brandName} and are intended strictly for personal learning.
              </p>
            </>
          )}

          {page === 'refund' && (
            <>
              <span className="section-kicker">Enrollment Policy</span>
              <h1 className="subpage-title">Refund Policy</h1>
              <p className="legal-org-line">
                <strong>Organization:</strong> {SITE_CONFIG.brandName} &middot; {SITE_CONFIG.location}
              </p>
              <h2>1. Digital Educational Offerings</h2>
              <p>
                Live online workshops, masterclasses and structured programs delivered by {SITE_CONFIG.brandName} are digital educational offerings. Due to the nature of digital education, fees paid for confirmed enrollments are generally non-refundable once access or enrollment confirmation is issued.
              </p>
              <p>
                Prospective learners are encouraged to review program details carefully and clarify any questions with our team before completing payment.
              </p>
              <h2>2. Duplicate or Failed Transactions</h2>
              <p>
                If a payment is debited more than once due to a technical or banking issue, please contact us via {contactRef} with transaction details for verification and reconciliation.
              </p>
            </>
          )}
        </article>
      </div>
    </section>
  );
};

export const NotFoundView: React.FC<{ onNavigate: NavigateFn }> = ({ onNavigate }) => (
  <section className="section-pad">
    <div className="container ds-narrow-center">
      <span className="section-kicker">Page Not Found</span>
      <h1 className="section-title">We Could Not Find That Page</h1>
      <p className="ds-prose">
        The link you followed may have moved or no longer exists. Explore our programs or return to the homepage.
      </p>
      <div className="ds-hero-cta-row ds-center-row">
        <a href="/" onClick={makeNavHandler(onNavigate, '/')} className="btn btn-primary">
          Return Home
        </a>
        <a href="/programs" onClick={makeNavHandler(onNavigate, '/programs')} className="btn btn-outline-dark">
          Explore Programs
        </a>
      </div>
    </div>
  </section>
);
