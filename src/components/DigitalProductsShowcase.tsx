import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  ExternalLink,
  Flame,
  Leaf,
  Sparkles,
  Sprout,
  Sun,
  Wand2,
  X,
} from 'lucide-react';
import { formatINR, getWhatsAppEnquiryUrl, SITE_CONFIG } from '../config/siteConfig';
import {
  DIGITAL_PRODUCT_CATEGORIES,
  DIGITAL_PRODUCTS,
  type DigitalProduct,
  type DigitalProductCategory,
} from '../data/siteData';
import { BrandImage } from './SharedUI';

interface DigitalProductsShowcaseProps {
  onOpenEnquiry: (itemTitle: string, source: string) => void;
  sourcePrefix?: string;
}

function renderRemedyIcon(icon: DigitalProduct['icon']) {
  const props = { size: 17, strokeWidth: 2, 'aria-hidden': true as const };
  switch (icon) {
    case 'leaf':
      return <Leaf {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'wand':
      return <Wand2 {...props} />;
    case 'flame':
      return <Flame {...props} />;
    case 'sprout':
      return <Sprout {...props} />;
    case 'sun':
      return <Sun {...props} />;
  }
}

export const DigitalProductsShowcase: React.FC<DigitalProductsShowcaseProps> = ({
  onOpenEnquiry,
  sourcePrefix = 'digital_products',
}) => {
  const [activeCategory, setActiveCategory] = useState<'All' | DigitalProductCategory>('All');
  const [selectedReport, setSelectedReport] = useState<DigitalProduct | null>(null);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return DIGITAL_PRODUCTS;
    return DIGITAL_PRODUCTS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    if (!selectedReport) return;
    document.body.classList.add('modal-open');
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedReport(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('modal-open');
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedReport]);

  const gatewayUrl = selectedReport
    ? SITE_CONFIG.integrations.paymentGatewayUrls[selectedReport.slug]?.trim() || ''
    : '';
  const whatsappUrl = selectedReport ? getWhatsAppEnquiryUrl(selectedReport.title) : null;

  return (
    <>
      <div
        className="ds-dp-filters"
        role="tablist"
        aria-label="Filter digital products by category"
      >
        {DIGITAL_PRODUCT_CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`ds-dp-filter-btn${isActive ? ' is-active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="ds-dp-grid">
        {filteredProducts.map((product) => (
          <article key={product.slug} className="ds-dp-card">
            <button
              type="button"
              className="ds-dp-card-btn"
              onClick={() => setSelectedReport(product)}
              aria-label={`View details for ${product.title}, ${formatINR(product.price)}`}
            >
              <div className="ds-dp-cover-wrap">
                <BrandImage
                  src={product.image}
                  alt={product.imageAlt}
                  className={`ds-dp-cover-img${product.cropInset ? ' is-crop-inset' : ''}`}
                  fallbackTitle={product.title}
                />
                <span className="ds-dp-corner-icon" aria-hidden="true">
                  {renderRemedyIcon(product.icon)}
                </span>
              </div>

              <div className="ds-dp-card-body">
                <h3 className="ds-dp-question">{product.question}</h3>
                <p className="ds-dp-price tabular-nums">{formatINR(product.price)}</p>
              </div>
            </button>
          </article>
        ))}
      </div>

      {selectedReport && (
        <div
          className="enrol-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ds-report-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedReport(null);
          }}
        >
          <div className="enrol-modal-dialog ds-dp-modal">
            <button
              type="button"
              className="enrol-modal-close"
              aria-label="Close report preview"
              onClick={() => setSelectedReport(null)}
            >
              <X size={16} strokeWidth={2.2} aria-hidden="true" />
            </button>

            <div className="ds-dp-modal-grid">
              <div className="ds-dp-modal-media">
                <BrandImage
                  src={selectedReport.image}
                  alt={selectedReport.imageAlt}
                  className={`ds-dp-modal-img${selectedReport.cropInset ? ' is-crop-inset' : ''}`}
                  fallbackTitle={selectedReport.title}
                />
              </div>

              <div className="ds-dp-modal-content">
                <div className="ds-meta-line">
                  <span>{selectedReport.category}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{selectedReport.formatLabel}</span>
                </div>

                <h3 className="ds-dp-modal-title" id="ds-report-modal-title">
                  {selectedReport.title}
                </h3>
                <p className="ds-dp-modal-question">{selectedReport.question}</p>
                <div className="ds-dp-modal-price tabular-nums">
                  {formatINR(selectedReport.price)}
                </div>

                <p className="ds-prose ds-dp-modal-summary">{selectedReport.summary}</p>

                <ul className="ds-dp-modal-list">
                  {selectedReport.highlights.map((item) => (
                    <li key={item}>
                      <Check size={15} strokeWidth={2.4} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="ds-dp-modal-actions">
                  {gatewayUrl ? (
                    <a
                      href={gatewayUrl}
                      target="_top"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-block tabular-nums"
                    >
                      <span>Get Digital Guide &ndash; {formatINR(selectedReport.price)}</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-primary btn-block tabular-nums"
                      onClick={() => {
                        const title = selectedReport.title;
                        setSelectedReport(null);
                        onOpenEnquiry(title, `${sourcePrefix}_${selectedReport.slug}`);
                      }}
                    >
                      <span>Order Guide &ndash; {formatINR(selectedReport.price)}</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </button>
                  )}

                  {whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline-dark btn-block"
                    >
                      <span>WhatsApp Enquiry</span>
                      <ExternalLink size={15} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
