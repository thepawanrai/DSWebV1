import React, { useEffect, useMemo, useState } from 'react';
import { SITE_CONFIG } from './config/siteConfig';
import { PROGRAMS } from './data/siteData';
import { applyPageSeo } from './utils/seo';
import {
  captureAttribution,
  initOptionalTracking,
  trackPageView,
} from './utils/tracking';
import { SUBMISSION_STORAGE_KEY, type SubmissionSummary } from './utils/enquiry';
import { SiteLayout, SiteLoader } from './components/SiteLayout';
import { EnquiryModal } from './components/EnquiryModal';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProgramsPage } from './pages/ProgramsPage';
import { ProgramDetailPage } from './pages/ProgramDetailPage';
import { ModalitiesPage } from './pages/ModalitiesPage';
import { CoursesPage } from './pages/CoursesPage';
import { DigitalProductsPage } from './pages/DigitalProductsPage';
import { OfferingsPage } from './pages/OfferingsPage';
import { LiveWorkshopsPage } from './pages/LiveWorkshopsPage';
import { ContactPage } from './pages/ContactPage';
import { LegalView, NotFoundView, ThankYouView } from './pages/UtilityPages';
import { FloatingActions } from './components/FloatingActions';

function getCurrentLocation(): { pathname: string; search: string } {
  if (typeof window === 'undefined') return { pathname: '/', search: '' };
  const cleanPath = window.location.pathname.replace(/\/+$/, '') || '/';
  return { pathname: cleanPath, search: window.location.search };
}

export default function App() {
  const [loc, setLoc] = useState(getCurrentLocation);
  const [lastSubmission, setLastSubmission] = useState<SubmissionSummary | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      const raw = window.sessionStorage.getItem(SUBMISSION_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SubmissionSummary) : null;
    } catch {
      return null;
    }
  });
  const [enquiryModal, setEnquiryModal] = useState<{
    open: boolean;
    program?: string;
    source?: string;
  }>({ open: false });

  useEffect(() => {
    initOptionalTracking();
    captureAttribution();
    const onPopState = () => {
      setLoc(getCurrentLocation());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (target: string) => {
    const url = new URL(target, window.location.origin);
    const nextPath = url.pathname.replace(/\/+$/, '') || '/';
    const nextSearch = url.search;
    if (nextPath !== loc.pathname || nextSearch !== loc.search) {
      window.history.pushState({}, '', `${nextPath}${nextSearch}`);
    }
    setLoc({ pathname: nextPath, search: nextSearch });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openEnquiry = (programTitle: string, source: string) => {
    setEnquiryModal({ open: true, program: programTitle, source });
  };

  const handleEnquirySuccess = (summary: SubmissionSummary) => {
    setLastSubmission(summary);
    setEnquiryModal({ open: false });
    navigate('/thank-you');
  };

  const searchParams = useMemo(() => new URLSearchParams(loc.search), [loc.search]);

  const matchedProgram = useMemo(() => {
    if (!loc.pathname.startsWith('/programs/')) return null;
    const slug = loc.pathname.slice('/programs/'.length);
    return PROGRAMS.find((p) => p.slug === slug) || null;
  }, [loc.pathname]);

  useEffect(() => {
    let title = `${SITE_CONFIG.brandName} – ${SITE_CONFIG.tagline}`;
    let description = SITE_CONFIG.description;
    let noindex = false;
    let jsonLd: Record<string, unknown> | undefined;

    if (loc.pathname === '/') {
      title = 'DivyaShakti Occult Sciences – Discover the Divine Power';
      description =
        'Explore ancient wisdom, rare occult modalities, live masterclasses and structured spiritual learning programs with DivyaShakti Occult Sciences, Delhi, India.';
      jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'EducationalOrganization',
        name: SITE_CONFIG.brandName,
        slogan: SITE_CONFIG.tagline,
        description: SITE_CONFIG.description,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Delhi',
          addressCountry: 'IN',
        },
        sameAs: [
          SITE_CONFIG.socials.instagram,
          SITE_CONFIG.socials.facebook,
          SITE_CONFIG.socials.youtube,
        ],
      };
    } else if (loc.pathname === '/about') {
      title = 'About Us | DivyaShakti Occult Sciences';
      description =
        'Learn about DivyaShakti Occult Sciences — our vision, mission, philosophy, structured approach to occult learning, and institutional credentials.';
    } else if (loc.pathname === '/offerings') {
      title = 'Our Offerings | DivyaShakti Occult Sciences';
      description =
        'Explore all DivyaShakti Occult Sciences offerings in one place: live workshops, self-paced courses, ₹99 digital remedy guides, and short-term, mid-term, and long-term programs.';
    } else if (loc.pathname === '/programs') {
      title = 'Explore Programs | DivyaShakti Occult Sciences';
      description =
        'Browse short-term masterclasses, 3–7 day specialised workshops, and upcoming occult sciences learning programs including Angel Nitika, Angel Reiki and Money Reiki.';
    } else if (matchedProgram) {
      title = matchedProgram.seoTitle;
      description = matchedProgram.seoDescription;
      jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Course',
        name: matchedProgram.title,
        description: matchedProgram.shortDescription,
        provider: {
          '@type': 'EducationalOrganization',
          name: SITE_CONFIG.brandName,
        },
        ...(typeof matchedProgram.price === 'number'
          ? {
              offers: {
                '@type': 'Offer',
                price: String(matchedProgram.price),
                priceCurrency: 'INR',
              },
            }
          : {}),
      };
    } else if (loc.pathname === '/courses') {
      title = 'Self-Paced Courses | DivyaShakti Occult Sciences';
      description =
        'Explore upcoming self-paced recorded courses from DivyaShakti Occult Sciences across Angel Reiki, Archangel studies, Angel Nitika and Money Reiki.';
    } else if (loc.pathname === '/digital-products') {
      title = 'Digital Products & Remedy Guides | DivyaShakti Occult Sciences';
      description =
        'Explore ₹99 digital remedy guides from DivyaShakti Occult Sciences: Cumin Seeds Remedies, New Year Remedies, Magical Switch Words & Codes for Success, Camphor Remedies, Coriander Remedies and Cinnamon Wonders Remedies.';
    } else if (loc.pathname === '/modalities') {
      title = 'Our Modalities | DivyaShakti Occult Sciences';
      description =
        'Explore the diverse categories and documented entries within the DivyaShakti Occult Sciences learning ecosystem of 100+ specialised modalities.';
    } else if (loc.pathname === '/live-workshops') {
      title = 'Live Workshops & Learning Events | DivyaShakti Occult Sciences';
      description =
        'View live online masterclasses, multi-day group workshops, batch flexibility and upcoming learning events at DivyaShakti Occult Sciences.';
    } else if (loc.pathname === '/contact') {
      title = 'Contact Us | DivyaShakti Occult Sciences';
      description =
        'Connect with DivyaShakti Occult Sciences in Delhi, India for program enquiries, upcoming live batch details and spiritual learning guidance.';
    } else if (loc.pathname === '/thank-you') {
      title = 'Thank You | DivyaShakti Occult Sciences';
      noindex = true;
    } else if (loc.pathname === '/privacy-policy') {
      title = 'Privacy Policy | DivyaShakti Occult Sciences';
    } else if (loc.pathname === '/terms-and-conditions') {
      title = 'Terms and Conditions | DivyaShakti Occult Sciences';
    } else if (loc.pathname === '/refund-policy') {
      title = 'Refund Policy | DivyaShakti Occult Sciences';
    } else {
      title = 'Page Not Found | DivyaShakti Occult Sciences';
      noindex = true;
    }

    applyPageSeo({ title, description, path: loc.pathname, noindex, jsonLd });
    trackPageView(loc.pathname, title);
  }, [loc.pathname, matchedProgram]);

  let content: React.ReactNode;

  if (loc.pathname === '/') {
    content = <HomePage onNavigate={navigate} onOpenEnquiry={openEnquiry} />;
  } else if (loc.pathname === '/about') {
    content = <AboutPage onNavigate={navigate} />;
  } else if (loc.pathname === '/offerings') {
    content = <OfferingsPage onNavigate={navigate} onOpenEnquiry={openEnquiry} />;
  } else if (loc.pathname === '/programs') {
    content = (
      <ProgramsPage
        onNavigate={navigate}
        initialDuration={searchParams.get('duration') || undefined}
      />
    );
  } else if (matchedProgram) {
    content = (
      <ProgramDetailPage
        program={matchedProgram}
        onNavigate={navigate}
        onOpenEnquiry={openEnquiry}
      />
    );
  } else if (loc.pathname === '/courses') {
    content = <CoursesPage onNavigate={navigate} onOpenEnquiry={openEnquiry} />;
  } else if (loc.pathname === '/digital-products') {
    content = <DigitalProductsPage onNavigate={navigate} onOpenEnquiry={openEnquiry} />;
  } else if (loc.pathname === '/modalities') {
    content = (
      <ModalitiesPage
        onNavigate={navigate}
        initialCategory={searchParams.get('category') || undefined}
      />
    );
  } else if (loc.pathname === '/live-workshops') {
    content = <LiveWorkshopsPage onNavigate={navigate} onOpenEnquiry={openEnquiry} />;
  } else if (loc.pathname === '/contact') {
    content = <ContactPage onNavigate={navigate} onSuccess={handleEnquirySuccess} />;
  } else if (loc.pathname === '/thank-you') {
    content = <ThankYouView summary={lastSubmission} onNavigate={navigate} />;
  } else if (loc.pathname === '/privacy-policy') {
    content = <LegalView page="privacy" onNavigate={navigate} />;
  } else if (loc.pathname === '/terms-and-conditions') {
    content = <LegalView page="terms" onNavigate={navigate} />;
  } else if (loc.pathname === '/refund-policy') {
    content = <LegalView page="refund" onNavigate={navigate} />;
  } else {
    content = <NotFoundView onNavigate={navigate} />;
  }

  return (
    <>
      <SiteLoader />
      <SiteLayout currentPath={loc.pathname} onNavigate={navigate}>
        {content}
      </SiteLayout>
      <FloatingActions onNavigate={navigate} />
      <EnquiryModal
        open={enquiryModal.open}
        initialProgram={enquiryModal.program}
        source={enquiryModal.source}
        onClose={() => setEnquiryModal({ open: false })}
        onSuccess={handleEnquirySuccess}
      />
    </>
  );
}
