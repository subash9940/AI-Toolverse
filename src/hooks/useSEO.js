import { useEffect } from 'react';
import { APP_NAME } from '../utils/constants';

function setMetaTag(attr, key, value) {
  let tag = document.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', value);
}

export function useSEO({ title, description }) {
  useEffect(() => {
    const fullTitle = title ? `${title} — ${APP_NAME}` : `${APP_NAME} — Discover the Best AI Tools for Everything`;
    document.title = fullTitle;

    if (description) {
      setMetaTag('name', 'description', description);
      setMetaTag('property', 'og:description', description);
      setMetaTag('name', 'twitter:description', description);
    }

    setMetaTag('property', 'og:title', fullTitle);
    setMetaTag('name', 'twitter:title', fullTitle);
  }, [title, description]);
}
