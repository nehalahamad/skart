import Link from 'next/link';
import Image from 'next/image';
import styles from '../styles/ProductCard.module.css';
import { formatPrice } from '../lib/api';
import { useCart } from '../context/CartContext';
import { getProductImage } from '../lib/productImages';

export default function ProductCard({ product, index = 0 }) {
  const { addToCart } = useCart();
  
  // Get the first SKU for price display
  const primarySku = product.skus?.[0];
  const price = primarySku?.price_paise || 0;
  const inStock = primarySku?.stock_qty > 0;

  // Get curated product image
  const imageUrl = getProductImage(product, 0);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (primarySku) {
      addToCart(product, primarySku, 1);
    }
  };

  return (
    <article 
      className={styles.card}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <Link href={`/products/${product.slug || product.id}`} className={styles.link}>
        <div className={styles.imageWrapper}>
          <Image 
            src={imageUrl}
            alt={product.title}
            className={styles.image}
            width={400}
            height={400}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            loading={index < 4 ? 'eager' : 'lazy'}
            placeholder="blur"
            blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAUH/8QAIhAAAgICAQQDAAAAAAAAAAAAAQIDBAARIQUGEhMxQVH/xAAVAQEBAAAAAAAAAAAAAAAAAAADBP/EABsRAAICAwEAAAAAAAAAAAAAAAECAAMREiEE/9oADAMBAAIRAxEAPwC7090x1S5bkq27tZIBEGULGSSSdgknHe6//9k="
          />
          {!inStock && (
            <div className={styles.outOfStock} aria-label="Out of stock">Out of Stock</div>
          )}
          <div className={styles.overlay}>
            <button 
              className={styles.quickView}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
              Quick View
            </button>
          </div>
        </div>
        
        <div className={styles.content}>
          {product.vendor_name && (
            <span className={styles.vendor}>{product.vendor_name}</span>
          )}
          <h3 className={styles.title}>{product.title}</h3>
          
          <div className={styles.footer}>
            <div className={styles.priceWrapper}>
              <span className={styles.price}>{formatPrice(price)}</span>
            </div>
            
            {inStock && (
              <button 
                className={styles.addBtn}
                onClick={handleAddToCart}
                aria-label="Add to cart"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="5" x2="12" y2="19"/>
                  <line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
              </button>
            )}
          </div>
        </div>
      </Link>
    </article>
  );
}

