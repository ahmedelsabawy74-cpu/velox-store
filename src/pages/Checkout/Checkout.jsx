
import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { StateFeedback } from '../../components/common/StateFeedback';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { submitOrder } from '../../services/orderService';
import { sendOrderEmail } from '../../services/emailService';
import { formatPriceEGP } from '../../utils/formatters';
import { validateCheckoutForm } from '../../utils/validation';
import './Checkout.css';

export const Checkout = () => {
  const { items, subtotal, shippingFee, total, clearCart } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    city: '',
    address: '',
    notes: '',
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [receipt, setReceipt] = useState(null);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));

    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateCheckoutForm(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      showToast(
        'Please review the highlighted delivery fields.',
        'warning'
      );
      return;
    }

    setSubmitting(true);
    setSubmitError(null);

    try {
      // Step 1: Submit the order
      const response = await submitOrder({
        customer: {
          ...form,
          fullName: form.fullName.trim(),
          phone: form.phone.trim(),
          email: form.email?.trim() || undefined,
          city: form.city.trim(),
          address: form.address.trim(),
          notes: form.notes?.trim() || undefined,
        },

        items: items.map((item) => ({
          productId: item.product.id,
          name: item.product.name,
          quantity: item.quantity,
          unitPrice: item.product.price,
          selectedSize: item.selectedSize,
          selectedColor: item.selectedColor,
        })),

        subtotal,
        shippingFee,
        total,
        paymentMethod: 'COD',
      });

      // Step 2: Send order details to your email
      let emailSent = false;

      try {
        await sendOrderEmail({
          customer: {
            ...form,
            fullName: form.fullName.trim(),
            phone: form.phone.trim(),
            email: form.email?.trim() || '',
            city: form.city.trim(),
            address: form.address.trim(),
            notes: form.notes?.trim() || '',
          },

          items,
          subtotal,
          shippingFee,
          total,

          orderReference: response.orderReference,
        });

        emailSent = true;

        console.log('Order email sent successfully.');
      } catch (emailError) {
        console.error('Email sending failed:', emailError);
      }

      // Step 3: Show order success
      setReceipt(response);
      clearCart();

      if (emailSent) {
        showToast('Order confirmed successfully!', 'success');
      } else {
        showToast(
          'Order received, but email notification failed.',
          'warning'
        );
      }

    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Unable to submit your order right now.';

      setSubmitError(message);

    } finally {
      setSubmitting(false);
    }
  };

  // Order Success Screen
  if (receipt) {
    return (
      <div className="container-shell checkout-page">
        <div className="order-success-box">

          <div className="order-success-icon">
            <CheckCircle2 size={38} strokeWidth={1.8} />
          </div>

          <h2>Order Confirmed!</h2>

          <p>
            Thank you for your order.
            Your order has been successfully received.
          </p>

          <p className="order-success-contact">
            Our team will contact you via WhatsApp shortly
            to confirm your order and delivery details.
          </p>

          <Link
            to="/collections"
            className="cart-checkout-btn"
          >
            Continue Shopping
          </Link>

        </div>
      </div>
    );
  }

  return (
    <div className="container-shell checkout-page">

      <h1 className="checkout-title">Checkout</h1>

      {items.length === 0 ? (
        <StateFeedback
          variant="empty"
          title="Your Shopping Bag is Empty"
          description="Add garments to your bag before proceeding to Cash on Delivery checkout."
          actionLabel="Browse Collection"
          onAction={() => navigate('/collections')}
        />
      ) : (
        <div className="checkout-layout">

          {/* Checkout Form */}
          <form
            className="checkout-form"
            onSubmit={handleSubmit}
            noValidate
          >

            <h2 className="checkout-section-heading">
              Delivery Details
            </h2>

            <div className="checkout-fields-grid">

              {/* Full Name */}
              <div className="checkout-field">
                <label
                  htmlFor="checkout-fullname"
                  className="checkout-label"
                >
                  Full Name *
                </label>

                <input
                  id="checkout-fullname"
                  type="text"
                  className="checkout-input"
                  value={form.fullName}
                  onChange={(e) =>
                    updateField('fullName', e.target.value)
                  }
                />

                {errors.fullName && (
                  <span className="checkout-error">
                    {errors.fullName}
                  </span>
                )}
              </div>

              {/* Phone */}
              <div className="checkout-field">
                <label
                  htmlFor="checkout-phone"
                  className="checkout-label"
                >
                  Mobile Number *
                </label>

                <input
                  id="checkout-phone"
                  type="tel"
                  placeholder="01XXXXXXXXX"
                  className="checkout-input"
                  value={form.phone}
                  onChange={(e) =>
                    updateField('phone', e.target.value)
                  }
                />

                {errors.phone && (
                  <span className="checkout-error">
                    {errors.phone}
                  </span>
                )}
              </div>

              {/* Email */}
              <div className="checkout-field">
                <label
                  htmlFor="checkout-email"
                  className="checkout-label"
                >
                  Email (Optional)
                </label>

                <input
                  id="checkout-email"
                  type="email"
                  className="checkout-input"
                  value={form.email}
                  onChange={(e) =>
                    updateField('email', e.target.value)
                  }
                />

                {errors.email && (
                  <span className="checkout-error">
                    {errors.email}
                  </span>
                )}
              </div>

              {/* City */}
              <div className="checkout-field">
                <label
                  htmlFor="checkout-city"
                  className="checkout-label"
                >
                  City / Governorate *
                </label>

                <input
                  id="checkout-city"
                  type="text"
                  placeholder="Cairo, Giza, Alexandria..."
                  className="checkout-input"
                  value={form.city}
                  onChange={(e) =>
                    updateField('city', e.target.value)
                  }
                />

                {errors.city && (
                  <span className="checkout-error">
                    {errors.city}
                  </span>
                )}
              </div>

              {/* Address */}
              <div className="checkout-field checkout-field--full">
                <label
                  htmlFor="checkout-address"
                  className="checkout-label"
                >
                  Street Address &amp; Building Details *
                </label>

                <input
                  id="checkout-address"
                  type="text"
                  className="checkout-input"
                  value={form.address}
                  onChange={(e) =>
                    updateField('address', e.target.value)
                  }
                />

                {errors.address && (
                  <span className="checkout-error">
                    {errors.address}
                  </span>
                )}
              </div>

              {/* Notes */}
              <div className="checkout-field checkout-field--full">
                <label
                  htmlFor="checkout-notes"
                  className="checkout-label"
                >
                  Order Notes (Optional)
                </label>

                <textarea
                  id="checkout-notes"
                  rows={3}
                  className="checkout-textarea"
                  placeholder="Preferred delivery window or gate instructions..."
                  value={form.notes}
                  onChange={(e) =>
                    updateField('notes', e.target.value)
                  }
                />
              </div>

            </div>

            {/* Payment Method */}
            <div className="checkout-payment-card">
              <span className="checkout-payment-title">
                Payment Method: Cash on Delivery (COD)
              </span>

              <span className="checkout-payment-desc">
                Pay in cash directly to our courier upon inspecting your delivery package.
              </span>
            </div>

            {/* Submit Error */}
            {submitError && (
              <p className="checkout-error" role="alert">
                {submitError}
              </p>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="checkout-submit-btn"
              disabled={submitting}
            >
              {submitting
                ? 'Preparing Order...'
                : `Confirm COD Order · ${formatPriceEGP(total)}`
              }
            </button>

          </form>

          {/* Order Summary */}
          <aside
            className="checkout-summary"
            aria-label="Order summary"
          >

            <h2 className="checkout-section-heading">
              Order Summary
            </h2>

            <div className="checkout-summary-items">

              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}`}
                  className="checkout-summary-item"
                >

                  <div>
                    <div>
                      {item.product.name} &times; {item.quantity}
                    </div>

                    <div className="checkout-summary-item-meta">
                      Size: {item.selectedSize} · Color: {item.selectedColor}
                    </div>
                  </div>

                  <span className="tabular-price">
                    {formatPriceEGP(
                      item.product.price * item.quantity
                    )}
                  </span>

                </div>
              ))}

            </div>

            {/* Subtotal */}
            <div className="cart-summary-row">
              <span>Subtotal</span>

              <span className="cart-summary-value">
                {formatPriceEGP(subtotal)}
              </span>
            </div>

            {/* Shipping */}
            <div className="cart-summary-row">
              <span>Shipping</span>

              <span className="cart-summary-value">
                {shippingFee === 0
                  ? 'Complimentary'
                  : formatPriceEGP(shippingFee)
                }
              </span>
            </div>

            {/* Total */}
            <div className="cart-summary-total">
              <span>Final Total</span>

              <span>
                {formatPriceEGP(total)}
              </span>
            </div>

          </aside>

        </div>
      )}

    </div>
  );
};
