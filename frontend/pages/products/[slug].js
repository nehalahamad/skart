import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/Layout';
import { apiGet, formatPrice } from '../../lib/api';
import { useCart } from '../../context/CartContext';
import { getProductImage, getProductImages } from '../../lib/productImages';
import styles from '../../styles/ProductDetail.module.css';

export default function ProductDetailPage({ product }) {
  const { addToCart } = useCart();
  const [selectedSku, setSelectedSku] = useState(product?.skus?.[0] || null);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Get product images
  const productImageList = product ? getProductImages(product) : [];

  if (!product) {
    return (
      <Layout 
        title="Product Not Found"
        description="The product you're looking for could not be found."
        noIndex={true}
      >
        <div className={styles.page}>
          <div className="container">
            <div className={styles.notFound}>
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <path d="M16 16s-1.5-2-4-2-4 2-4 2"/>
                <line x1="9" y1="9" x2="9.01" y2="9"/>
                <line x1="15" y1="9" x2="15.01" y2="9"/>
              </svg>
              <h1>Product Not Found</h1>
              <p>The product you're looking for doesn't exist or has been removed.</p>
              <Link href="/products" className="btn btn-primary">
                Browse Products
              </Link>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  const imageUrl = productImageList[activeImageIndex] || getProductImage(product, 0);
  const inStock = selectedSku?.stock_qty > 0;
  const priceInRupees = selectedSku ? selectedSku.price_paise / 100 : 0;

  const handleAddToCart = () => {
    if (selectedSku && inStock) {
      addToCart(product, selectedSku, quantity);
      setAddedToCart(true);
      setTimeout(() => setAddedToCart(false), 2000);
    }
  };

  const handleQuantityChange = (delta) => {
    const newQty = quantity + delta;
    if (newQty >= 1 && newQty <= (selectedSku?.stock_qty || 10)) {
      setQuantity(newQty);
    }
  };

  // Prepare SEO data for the product
  const productSeoData = {
    title: product.title,
    description: product.description,
    image: imageUrl,
    sku: selectedSku?.code,
    price: priceInRupees,
    inStock: inStock,
    vendor: product.vendor_name,
  };

  // Prepare breadcrumb data
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Products', url: '/products' },
    { name: product.title },
  ];

  return (
    <Layout 
      title={product.title}
      description={product.description || `Buy ${product.title} from ${product.vendor_name || 'SKart'}. ${inStock ? 'In stock and ready to ship.' : 'Currently out of stock.'}`}
      image={imageUrl}
      product={productSeoData}
      breadcrumbs={breadcrumbs}
    >
      <div className={styles.page}>
        <div className="container">
          {/* Breadcrumb */}
          <nav className={styles.breadcrumb}>
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/products">Products</Link>
            <span>/</span>
            <span>{product.title}</span>
          </nav>

          <div className={styles.content}>
            {/* Image Gallery */}
            <div className={styles.gallery}>
              <div className={styles.mainImage}>
                <Image 
                  src={imageUrl} 
                  alt={product.title}
                  width={600}
                  height={600}
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                {!inStock && (
                  <div className={styles.outOfStock} aria-label="Out of stock">Out of Stock</div>
                )}
              </div>
              <div className={styles.thumbnails} role="tablist" aria-label="Product images">
                {productImageList.map((img, i) => (
                  <button 
                    key={i} 
                    className={`${styles.thumbnail} ${activeImageIndex === i ? styles.active : ''}`}
                    onClick={() => setActiveImageIndex(i)}
                    role="tab"
                    aria-selected={activeImageIndex === i}
                    aria-label={`View image ${i + 1} of ${productImageList.length}`}
                  >
                    <Image 
                      src={img} 
                      alt={`${product.title} view ${i + 1}`}
                      width={80}
                      height={80}
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className={styles.info}>
              <div className={styles.header}>
                {product.vendor_name && (
                  <Link href={`/vendors/${product.vendor_id}`} className={styles.vendor}>
                    {product.vendor_name}
                  </Link>
                )}
                <h1 className={styles.title}>{product.title}</h1>
                
                <div className={styles.priceSection}>
                  <span className={styles.price}>
                    {formatPrice(selectedSku?.price_paise || 0)}
                  </span>
                  <span className={styles.stock}>
                    {inStock ? (
                      <>
                        <span className="status-dot active"></span>
                        In Stock ({selectedSku?.stock_qty} available)
                      </>
                    ) : (
                      <>
                        <span className="status-dot inactive"></span>
                        Out of Stock
                      </>
                    )}
                  </span>
                </div>
              </div>

              {product.description && (
                <div className={styles.description}>
                  <h3>Description</h3>
                  <p>{product.description}</p>
                </div>
              )}

              {/* SKU Selection */}
              {product.skus && product.skus.length > 1 && (
                <div className={styles.variants}>
                  <h3>Variants</h3>
                  <div className={styles.variantList}>
                    {product.skus.map((sku) => (
                      <button
                        key={sku.id}
                        className={`${styles.variantBtn} ${selectedSku?.id === sku.id ? styles.selected : ''}`}
                        onClick={() => {
                          setSelectedSku(sku);
                          setQuantity(1);
                        }}
                      >
                        <span className={styles.variantCode}>{sku.code}</span>
                        <span className={styles.variantPrice}>{formatPrice(sku.price_paise)}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity and Add to Cart */}
              <div className={styles.actions}>
                <div className={styles.quantity}>
                  <button 
                    onClick={() => handleQuantityChange(-1)}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"/>
                    </svg>
                  </button>
                  <span>{quantity}</span>
                  <button 
                    onClick={() => handleQuantityChange(1)}
                    disabled={quantity >= (selectedSku?.stock_qty || 10)}
                    aria-label="Increase quantity"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="12" y1="5" x2="12" y2="19"/>
                      <line x1="5" y1="12" x2="19" y2="12"/>
                    </svg>
                  </button>
                </div>

                <button 
                  className={`btn btn-primary btn-lg ${styles.addToCartBtn} ${addedToCart ? styles.added : ''}`}
                  onClick={handleAddToCart}
                  disabled={!inStock}
                >
                  {addedToCart ? (
                    <>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      Added to Cart
                    </>
                  ) : (
                    <>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="8" cy="21" r="1"/>
                        <circle cx="19" cy="21" r="1"/>
                        <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
                      </svg>
                      Add to Cart
                    </>
                  )}
                </button>
              </div>

              {/* Product Meta */}
              <div className={styles.meta}>
                <div className={styles.metaItem}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="1" y="3" width="15" height="13"/>
                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
                    <circle cx="5.5" cy="18.5" r="2.5"/>
                    <circle cx="18.5" cy="18.5" r="2.5"/>
                  </svg>
                  <span>Free shipping on orders over ₹500</span>
                </div>
                <div className={styles.metaItem}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 12a9 9 0 0 1-9 9m9-9a9 9 0 0 0-9-9m9 9H3m9 9a9 9 0 0 1-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9"/>
                  </svg>
                  <span>7-day easy returns</span>
                </div>
                <div className={styles.metaItem}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>
                  </svg>
                  <span>Secure checkout</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export async function getServerSideProps({ params }) {
  let product = null;

  try {
    // Try to get product by slug from API
    product = await apiGet(`/api/catalog/products/${params.slug}/`);
  } catch (error) {
    // If not found by slug, try from products list
    try {
      const products = await apiGet('/api/catalog/products/');
      product = products.find(p => p.slug === params.slug || p.id === parseInt(params.slug));
    } catch (e) {
      console.error('Failed to fetch product:', e);
    }
  }

  return {
    props: {
      product,
    },
  };
}

