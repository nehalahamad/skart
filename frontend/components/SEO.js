import Head from 'next/head';
import { useRouter } from 'next/router';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://skart.com';
const SITE_NAME = 'SKart';

/**
 * SEO Component for managing page-specific meta tags and structured data
 * 
 * @param {Object} props
 * @param {string} props.title - Page title
 * @param {string} props.description - Page description (unique per page)
 * @param {string} props.image - OG image URL
 * @param {string} props.type - Page type: 'website' | 'product' | 'article'
 * @param {Object} props.product - Product data for JSON-LD (optional)
 * @param {Object} props.breadcrumbs - Breadcrumb data for JSON-LD (optional)
 * @param {boolean} props.noIndex - Whether to noindex this page
 */
export default function SEO({
  title,
  description,
  image,
  type = 'website',
  product = null,
  breadcrumbs = null,
  noIndex = false,
}) {
  const router = useRouter();
  const canonicalUrl = `${SITE_URL}${router.asPath.split('?')[0]}`;
  
  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
  const defaultDescription = 'SKart - Your modern multi-vendor marketplace for authentic Indian ethnic wear, jewelry, and handicrafts.';
  const pageDescription = description || defaultDescription;
  const ogImage = image || `${SITE_URL}/og-default.jpg`;

  // Generate Product JSON-LD
  const generateProductSchema = () => {
    if (!product) return null;
    
    return {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.title,
      description: product.description || pageDescription,
      image: product.image || ogImage,
      sku: product.sku,
      brand: {
        '@type': 'Brand',
        name: product.vendor || SITE_NAME,
      },
      offers: {
        '@type': 'Offer',
        url: canonicalUrl,
        priceCurrency: 'INR',
        price: product.price,
        availability: product.inStock 
          ? 'https://schema.org/InStock' 
          : 'https://schema.org/OutOfStock',
        seller: {
          '@type': 'Organization',
          name: product.vendor || SITE_NAME,
        },
      },
    };
  };

  // Generate Breadcrumb JSON-LD
  const generateBreadcrumbSchema = () => {
    if (!breadcrumbs || breadcrumbs.length === 0) return null;
    
    return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: item.url ? `${SITE_URL}${item.url}` : undefined,
      })),
    };
  };

  // Organization schema (for homepage)
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    sameAs: [
      'https://twitter.com/skart',
      'https://instagram.com/skart',
      'https://github.com/skart',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+91-XXX-XXX-XXXX',
      contactType: 'customer service',
      availableLanguage: ['English', 'Hindi'],
    },
  };

  const productSchema = generateProductSchema();
  const breadcrumbSchema = generateBreadcrumbSchema();

  return (
    <Head>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      
      {/* Canonical URL */}
      <link rel="canonical" href={canonicalUrl} />
      
      {/* Robots */}
      {noIndex && <meta name="robots" content="noindex, nofollow" />}
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type === 'product' ? 'product' : 'website'} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:image" content={ogImage} />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={ogImage} />
      
      {/* Product-specific OG tags */}
      {product && (
        <>
          <meta property="product:price:amount" content={product.price} />
          <meta property="product:price:currency" content="INR" />
          <meta property="product:availability" content={product.inStock ? 'in stock' : 'out of stock'} />
        </>
      )}
      
      {/* JSON-LD Structured Data */}
      {router.pathname === '/' && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      )}
      
      {productSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
        />
      )}
      
      {breadcrumbSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      )}
    </Head>
  );
}

