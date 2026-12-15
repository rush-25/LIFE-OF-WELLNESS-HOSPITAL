import { useEffect } from 'react';
import { HEALTH_ARTICLES } from '../data/newsData';
import { SERVICES } from '../data/servicesData';
import { resolveRouteSeo, SITE_URL } from '../routes/routeConfig';
import { RoutePath } from '../types/navigation';

function upsertMeta(attrName: 'name' | 'property', attrValue: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function useSeo(route: RoutePath): void {
  useEffect(() => {
    const seo = resolveRouteSeo(route);
    const canonicalUrl = `${SITE_URL}${seo.canonicalPath === '/' ? '/' : seo.canonicalPath}`;

    document.title = seo.title;
    upsertMeta('name', 'description', seo.description);
    upsertCanonical(canonicalUrl);

    upsertMeta('property', 'og:title', seo.title);
    upsertMeta('property', 'og:description', seo.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:type', seo.ogType);
    upsertMeta('property', 'og:image', seo.ogImage);

    upsertMeta('name', 'twitter:title', seo.title);
    upsertMeta('name', 'twitter:description', seo.description);
    upsertMeta('name', 'twitter:image', seo.ogImage);

    // Build dynamic page-specific JSON-LD (@graph of BreadcrumbList + FAQPage / Article)
    const graph: Record<string, unknown>[] = [];

    if (seo.breadcrumbs.length > 1) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: seo.breadcrumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: `${SITE_URL}${crumb.path === '/' ? '/' : crumb.path}`,
        })),
      });
    }

    const service = SERVICES.find((s) => s.route === route);
    if (service && service.faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: service.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }

    if (route.startsWith('/news/')) {
      const slug = route.replace('/news/', '');
      const article = HEALTH_ARTICLES.find((a) => a.slug === slug);
      if (article) {
        graph.push({
          '@type': 'Article',
          headline: article.title,
          description: article.excerpt,
          image: `${SITE_URL}${article.image}`,
          author: {
            '@type': 'Organization',
            name: 'Life of Wellness Hospital',
          },
          publisher: {
            '@type': 'Organization',
            name: 'Life of Wellness Hospital',
            logo: {
              '@type': 'ImageObject',
              url: `${SITE_URL}/images/logo.webp`,
            },
          },
          mainEntityOfPage: canonicalUrl,
        });
      }
    }

    const scriptId = 'dynamic-seo-jsonld';
    let jsonLdScript = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (graph.length > 0) {
      if (!jsonLdScript) {
        jsonLdScript = document.createElement('script');
        jsonLdScript.id = scriptId;
        jsonLdScript.type = 'application/ld+json';
        document.head.appendChild(jsonLdScript);
      }
      jsonLdScript.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': graph,
      });
    } else if (jsonLdScript) {
      jsonLdScript.remove();
    }
  }, [route]);
}
