import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';
import Layout from '../components/Layout';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../lib/api';
import { getProductImage } from '../lib/productImages';
import styles from '../styles/Checkout.module.css';

export default function CheckoutPage() {
  const router = useRouter();
  const { cartItems, getCartTotal, clearCart, isLoaded } = useCart();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    // Contact
    email: '',
    phone: '',
    // Shipping
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    // Payment
    cardNumber: '',
    expiryMonth: '',
    expiryYear: '',
    cvv: '',
    cardName: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
      return;
    }
    
    setIsSubmitting(true);
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    clearCart();
    router.push('/checkout/success');
  };

  if (!isLoaded) {
    return (
      <Layout title="Checkout" description="Complete your purchase securely at SKart." noIndex={true}>
        <div className={styles.page}>
          <div className="container">
            <div className={styles.loading}>
              <div className={styles.spinner}></div>
              <p>Loading checkout...</p>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  if (cartItems.length === 0) {
    return (
      <Layout title="Checkout" description="Your cart is empty. Add products to checkout." noIndex={true}>
        <div className={styles.page}>
          <div className="container">
            <div className={styles.emptyCart}>
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="8" cy="21" r="1"/>
                <circle cx="19" cy="21" r="1"/>
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>
              </svg>
              <h1>Your cart is empty</h1>
              <p>Add some products before checking out.</p>
              <Link href="/products" className="btn btn-primary btn-lg">
                Browse Products
              </Link>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  const subtotal = getCartTotal();
  const shipping = subtotal >= 50000 ? 0 : 4900;
  const total = subtotal + shipping;

  const steps = [
    { num: 1, label: 'Contact' },
    { num: 2, label: 'Shipping' },
    { num: 3, label: 'Payment' },
  ];

  return (
    <Layout 
      title="Checkout" 
      description="Secure checkout process at SKart. Complete your order with our easy 3-step checkout."
      noIndex={true}
    >
      <div className={styles.page}>
        <div className="container">
          <div className={styles.header}>
            <h1>Checkout</h1>
            <div className={styles.steps}>
              {steps.map((s, i) => (
                <div 
                  key={s.num}
                  className={`${styles.step} ${step >= s.num ? styles.active : ''} ${step > s.num ? styles.completed : ''}`}
                >
                  <div className={styles.stepNum}>
                    {step > s.num ? (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    ) : (
                      s.num
                    )}
                  </div>
                  <span>{s.label}</span>
                  {i < steps.length - 1 && <div className={styles.stepLine} />}
                </div>
              ))}
            </div>
          </div>

          <div className={styles.content}>
            <form className={styles.form} onSubmit={handleSubmit}>
              {/* Step 1: Contact */}
              {step === 1 && (
                <div className={styles.formSection}>
                  <h2>Contact Information</h2>
                  <div className={styles.formGrid}>
                    <div className={styles.formGroup}>
                      <label htmlFor="email">Email</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="you@example.com"
                        required
                        aria-required="true"
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="phone">Phone</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        autoComplete="tel"
                        inputMode="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+91 98765 43210"
                        required
                        aria-required="true"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Shipping */}
              {step === 2 && (
                <div className={styles.formSection}>
                  <h2>Shipping Address</h2>
                  <div className={styles.formGrid}>
                    <div className={styles.formGroup}>
                      <label htmlFor="firstName">First Name</label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        autoComplete="given-name"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required
                        aria-required="true"
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="lastName">Last Name</label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        autoComplete="family-name"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        required
                        aria-required="true"
                      />
                    </div>
                    <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                      <label htmlFor="address">Address</label>
                      <input
                        type="text"
                        id="address"
                        name="address"
                        autoComplete="street-address"
                        value={formData.address}
                        onChange={handleInputChange}
                        placeholder="Street address"
                        required
                        aria-required="true"
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="city">City</label>
                      <input
                        type="text"
                        id="city"
                        name="city"
                        autoComplete="address-level2"
                        value={formData.city}
                        onChange={handleInputChange}
                        required
                        aria-required="true"
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="state">State</label>
                      <input
                        type="text"
                        id="state"
                        name="state"
                        autoComplete="address-level1"
                        value={formData.state}
                        onChange={handleInputChange}
                        required
                        aria-required="true"
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="pincode">Pincode</label>
                      <input
                        type="text"
                        id="pincode"
                        name="pincode"
                        autoComplete="postal-code"
                        inputMode="numeric"
                        value={formData.pincode}
                        onChange={handleInputChange}
                        pattern="[0-9]{6}"
                        required
                        aria-required="true"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Payment */}
              {step === 3 && (
                <div className={styles.formSection}>
                  <h2>Payment</h2>
                  <div className={styles.paymentMethods} role="radiogroup" aria-label="Payment method">
                    <button type="button" className={`${styles.paymentMethod} ${styles.active}`} role="radio" aria-checked="true">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                        <line x1="1" y1="10" x2="23" y2="10"/>
                      </svg>
                      Card
                    </button>
                    <button type="button" className={styles.paymentMethod} role="radio" aria-checked="false">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="2" y="4" width="20" height="16" rx="2"/>
                        <path d="M7 15h0M2 9.5h20"/>
                      </svg>
                      UPI
                    </button>
                    <button type="button" className={styles.paymentMethod} role="radio" aria-checked="false">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="12" r="10"/>
                        <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/>
                        <path d="M12 18V6"/>
                      </svg>
                      COD
                    </button>
                  </div>
                  <div className={styles.formGrid}>
                    <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                      <label htmlFor="cardNumber">Card Number</label>
                      <input
                        type="text"
                        id="cardNumber"
                        name="cardNumber"
                        autoComplete="cc-number"
                        inputMode="numeric"
                        maxLength="19"
                        value={formData.cardNumber}
                        onChange={handleInputChange}
                        placeholder="1234 5678 9012 3456"
                        required
                        aria-required="true"
                        aria-describedby="cardNumberHint"
                      />
                      <span id="cardNumberHint" className="visually-hidden">Enter your 16-digit card number</span>
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="expiryMonth">Expiry Month</label>
                      <input
                        type="text"
                        id="expiryMonth"
                        name="expiryMonth"
                        autoComplete="cc-exp-month"
                        inputMode="numeric"
                        maxLength="2"
                        value={formData.expiryMonth}
                        onChange={handleInputChange}
                        placeholder="MM"
                        required
                        aria-required="true"
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="expiryYear">Expiry Year</label>
                      <input
                        type="text"
                        id="expiryYear"
                        name="expiryYear"
                        autoComplete="cc-exp-year"
                        inputMode="numeric"
                        maxLength="2"
                        value={formData.expiryYear}
                        onChange={handleInputChange}
                        placeholder="YY"
                        required
                        aria-required="true"
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="cvv">Security Code (CVV)</label>
                      <input
                        type="text"
                        id="cvv"
                        name="cvv"
                        autoComplete="cc-csc"
                        inputMode="numeric"
                        maxLength="4"
                        value={formData.cvv}
                        onChange={handleInputChange}
                        placeholder="123"
                        required
                        aria-required="true"
                        aria-describedby="cvvHint"
                      />
                      <span id="cvvHint" className="visually-hidden">3 or 4 digit security code on the back of your card</span>
                    </div>
                    <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                      <label htmlFor="cardName">Name on Card</label>
                      <input
                        type="text"
                        id="cardName"
                        name="cardName"
                        autoComplete="cc-name"
                        value={formData.cardName}
                        onChange={handleInputChange}
                        required
                        aria-required="true"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className={styles.formActions}>
                {step > 1 && (
                  <button 
                    type="button" 
                    className="btn btn-secondary"
                    onClick={() => setStep(step - 1)}
                  >
                    Back
                  </button>
                )}
                <button 
                  type="submit" 
                  className="btn btn-primary btn-lg"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <div className={styles.btnSpinner}></div>
                      Processing...
                    </>
                  ) : step === 3 ? (
                    `Pay ${formatPrice(total)}`
                  ) : (
                    'Continue'
                  )}
                </button>
              </div>
            </form>

            {/* Order Summary */}
            <div className={styles.summary}>
              <h2>Order Summary</h2>
              <div className={styles.items}>
                {cartItems.map(item => (
                  <div key={item.sku.id} className={styles.item}>
                    <div className={styles.itemImage}>
                      <Image 
                        src={getProductImage(item.product, 0)}
                        alt={item.product.title}
                        width={60}
                        height={60}
                        loading="lazy"
                      />
                      <span className={styles.itemQty} aria-label={`Quantity: ${item.quantity}`}>{item.quantity}</span>
                    </div>
                    <div className={styles.itemInfo}>
                      <h3>{item.product.title}</h3>
                      <span>{item.sku.code}</span>
                    </div>
                    <span className={styles.itemPrice}>
                      {formatPrice(item.sku.price_paise * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
              <div className={styles.summaryRows}>
                <div className={styles.summaryRow}>
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className={styles.summaryRow}>
                  <span>Shipping</span>
                  <span>{shipping === 0 ? <span className={styles.free}>FREE</span> : formatPrice(shipping)}</span>
                </div>
              </div>
              <div className={styles.totalRow}>
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

