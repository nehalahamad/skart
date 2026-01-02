import Link from 'next/link';
import Image from 'next/image';
import Layout from '../components/Layout';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../lib/api';
import { getProductImage } from '../lib/productImages';
import styles from '../styles/Cart.module.css';

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, getCartTotal, isLoaded } = useCart();

  if (!isLoaded) {
    return (
      <Layout title="Cart" description="Your shopping cart at SKart." noIndex={true}>
        <div className={styles.page}>
          <div className="container">
            <div className={styles.loading}>
              <div className={styles.spinner}></div>
              <p>Loading cart...</p>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  if (cartItems.length === 0) {
    return (
      <Layout title="Cart" description="Your shopping cart is empty. Start shopping now!" noIndex={true}>
        <div className={styles.page}>
          <div className="container">
            <div className={styles.emptyCart}>
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="8" cy="21" r="1"/>
                <circle cx="19" cy="21" r="1"/>
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
              </svg>
              <h1>Your cart is empty</h1>
              <p>Looks like you haven't added anything to your cart yet.</p>
              <Link href="/products" className="btn btn-primary btn-lg">
                Start Shopping
              </Link>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  const subtotal = getCartTotal();
  const shipping = subtotal >= 50000 ? 0 : 4900; // Free shipping over ₹500
  const total = subtotal + shipping;

  return (
    <Layout 
      title="Cart" 
      description={`You have ${cartItems.length} item${cartItems.length !== 1 ? 's' : ''} in your cart. Review and proceed to checkout.`}
      noIndex={true}
    >
      <div className={styles.page}>
        <div className="container">
          <div className={styles.header}>
            <h1>Shopping Cart</h1>
            <span className={styles.itemCount}>
              {cartItems.length} item{cartItems.length !== 1 ? 's' : ''}
            </span>
          </div>

          <div className={styles.content}>
            {/* Cart Items */}
            <div className={styles.items}>
              {cartItems.map((item, index) => (
                <div 
                  key={item.sku.id} 
                  className={styles.item}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={styles.itemImage}>
                    <Image 
                      src={getProductImage(item.product, 0)}
                      alt={item.product.title}
                      width={100}
                      height={100}
                      loading="lazy"
                    />
                  </div>

                  <div className={styles.itemInfo}>
                    <Link href={`/products/${item.product.slug || item.product.id}`} className={styles.itemTitle}>
                      {item.product.title}
                    </Link>
                    <span className={styles.itemSku}>SKU: {item.sku.code}</span>
                    <span className={styles.itemPrice}>{formatPrice(item.sku.price_paise)}</span>
                  </div>

                  <div className={styles.itemActions}>
                    <div className={styles.quantity}>
                      <button 
                        onClick={() => updateQuantity(item.sku.id, item.quantity - 1)}
                        aria-label="Decrease quantity"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="5" y1="12" x2="19" y2="12"/>
                        </svg>
                      </button>
                      <span>{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.sku.id, item.quantity + 1)}
                        aria-label="Increase quantity"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="12" y1="5" x2="12" y2="19"/>
                          <line x1="5" y1="12" x2="19" y2="12"/>
                        </svg>
                      </button>
                    </div>

                    <span className={styles.itemSubtotal}>
                      {formatPrice(item.sku.price_paise * item.quantity)}
                    </span>

                    <button 
                      className={styles.removeBtn}
                      onClick={() => removeFromCart(item.sku.id)}
                      aria-label="Remove item"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 6h18"/>
                        <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/>
                        <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
                        <line x1="10" y1="11" x2="10" y2="17"/>
                        <line x1="14" y1="11" x2="14" y2="17"/>
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className={styles.summary}>
              <h2>Order Summary</h2>

              <div className={styles.summaryRows}>
                <div className={styles.summaryRow}>
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className={styles.summaryRow}>
                  <span>Shipping</span>
                  <span>
                    {shipping === 0 ? (
                      <span className={styles.free}>FREE</span>
                    ) : (
                      formatPrice(shipping)
                    )}
                  </span>
                </div>
                {shipping > 0 && (
                  <div className={styles.shippingNote}>
                    Add {formatPrice(50000 - subtotal)} more for free shipping
                  </div>
                )}
              </div>

              <div className={styles.totalRow}>
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>

              <Link href="/checkout" className="btn btn-primary btn-lg">
                Proceed to Checkout
              </Link>

              <div className={styles.paymentMethods}>
                <span>We accept</span>
                <div className={styles.paymentIcons}>
                  <svg width="32" height="20" viewBox="0 0 32 20" fill="currentColor">
                    <rect width="32" height="20" rx="2" fill="#1A1F71"/>
                    <text x="16" y="14" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold">VISA</text>
                  </svg>
                  <svg width="32" height="20" viewBox="0 0 32 20" fill="currentColor">
                    <rect width="32" height="20" rx="2" fill="#EB001B"/>
                    <circle cx="12" cy="10" r="6" fill="#EB001B"/>
                    <circle cx="20" cy="10" r="6" fill="#F79E1B"/>
                    <path d="M16 5a6 6 0 0 0 0 10 6 6 0 0 0 0-10z" fill="#FF5F00"/>
                  </svg>
                  <svg width="32" height="20" viewBox="0 0 32 20" fill="currentColor">
                    <rect width="32" height="20" rx="2" fill="#00457C"/>
                    <text x="16" y="14" textAnchor="middle" fill="white" fontSize="6" fontWeight="bold">PayPal</text>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <Link href="/products" className={styles.continueShopping}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 18-6-6 6-6"/>
            </svg>
            Continue Shopping
          </Link>
        </div>
      </div>
    </Layout>
  );
}

