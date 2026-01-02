import Navbar from './Navbar';
import Footer from './Footer';
import SEO from './SEO';
import styles from '../styles/Layout.module.css';

/**
 * Layout component wrapping all pages
 * 
 * @param {Object} props
 * @param {React.ReactNode} props.children - Page content
 * @param {string} props.title - Page title
 * @param {string} props.description - Unique page description for SEO
 * @param {string} props.image - OG image URL
 * @param {Object} props.product - Product data for JSON-LD
 * @param {Object[]} props.breadcrumbs - Breadcrumb data for JSON-LD
 * @param {boolean} props.noIndex - Whether to noindex this page
 */
export default function Layout({ 
  children, 
  title = 'SKart',
  description,
  image,
  product,
  breadcrumbs,
  noIndex = false,
}) {
  return (
    <>
      <SEO 
        title={title}
        description={description}
        image={image}
        type={product ? 'product' : 'website'}
        product={product}
        breadcrumbs={breadcrumbs}
        noIndex={noIndex}
      />
      <a href="#main-content" className={styles.skipLink}>
        Skip to main content
      </a>
      <div className={styles.wrapper}>
        <Navbar />
        <main id="main-content" className={styles.main} role="main">
          {children}
        </main>
        <Footer />
      </div>
    </>
  );
}

