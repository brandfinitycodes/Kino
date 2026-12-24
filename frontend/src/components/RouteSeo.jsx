import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { resolveRouteSeo } from '../seo/routeSeoConfig';

function upsertMetaTag(attributeName, attributeValue, content) {
  let element = document.head.querySelector(`meta[${attributeName}="${attributeValue}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attributeName, attributeValue);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertCanonicalLink(href) {
  let canonicalLink = document.head.querySelector('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', href);
}

/**
 * Synchronizes document head SEO tags and self-referencing canonical URL on every route change.
 */
const RouteSeo = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = resolveRouteSeo(pathname);

    document.title = seo.title;
    upsertCanonicalLink(seo.canonicalUrl);
    upsertMetaTag('name', 'title', seo.title);
    upsertMetaTag('name', 'description', seo.description);
    upsertMetaTag('name', 'robots', seo.robots);
    upsertMetaTag('property', 'og:url', seo.canonicalUrl);
    upsertMetaTag('property', 'og:title', seo.ogTitle);
    upsertMetaTag('property', 'og:description', seo.ogDescription);
    upsertMetaTag('name', 'twitter:url', seo.canonicalUrl);
    upsertMetaTag('name', 'twitter:title', seo.ogTitle);
    upsertMetaTag('name', 'twitter:description', seo.ogDescription);
  }, [pathname]);

  return null;
};

export default RouteSeo;
