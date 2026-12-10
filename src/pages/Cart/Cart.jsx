import React from 'react';
import { ArrowRight, Minus, Plus, Trash2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { SafeImage } from '../../components/common/SafeImage';
import { StateFeedback } from '../../components/common/StateFeedback';
import { useCart } from '../../context/CartContext';
import { getCartItemKey, getTotalQuantityForProduct } from '../../utils/cartLogic';
import { formatPriceEGP } from '../../utils/formatters';
import './Cart.css';

export const Cart = () => {
  const {
    items,
    itemCount,
    subtotal,
    shippingFee,
    total,
    amountToFreeShipping,
    updateQuantity,
    removeFromCart,
  } = useCart();

  const navigate = useNavigate();

  return (
    <div className="container-shell cart-page">
      <div className="cart-header">
        <h1 className="cart-title">Shopping Bag</h1>
        <span className="cart-count-label">
          {itemCount} {itemCount === 1 ? 'Piece' : 'Pieces'}
        </span>
      </div>

      {items.length === 0 ? (
        <StateFeedback
          variant="empty"
          title="Your Shopping Bag is Empty"
          description="Explore our seasonal collections of Egyptian cotton shirts, silk dresses, and tailored wool outerwear."
          actionLabel="Explore Collection"
          onAction={() => navigate('/collections')}
        />
      ) : (
        <div className="cart-layout">
          <div className="cart-items-list">
            {items.map((item) => {
              const totalForProduct = getTotalQuantityForProduct(items, item.product.id);
              const atStockMax = totalForProduct >= item.product.stock;

              return (
                <article
                  key={getCartItemKey(
                    item.product.id,
                    item.selectedSize,
                    item.selectedColor
                  )}
                  className="cart-item-row"
                >
                  <Link
                    to={`/product/${item.product.id}`}
                    className="cart-item-thumb"
                    aria-label={item.product.name}
                  >
                    <SafeImage
                      src={item.product.images[0]}
                      alt={item.product.name}
                      objectPosition="50% 20%"
                    />
                  </Link>

                  <div className="cart-item-info">
                    <Link to={`/product/${item.product.id}`} className="cart-item-name">
                      {item.product.name}
                    </Link>
                    <span className="cart-item-variant">
                      Size: {item.selectedSize} · Color: {item.selectedColor}
                    </span>
                    <span className="cart-item-unit-price">
                      {formatPriceEGP(item.product.price)} each
                    </span>

                    <div className="cart-item-controls">
                      <div className="cart-qty-box">
                        <button
                          type="button"
                          className="cart-qty-btn"
                          aria-label={`Decrease quantity of ${item.product.name}`}
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.selectedSize,
                              item.selectedColor,
                              item.quantity - 1
                            )
                          }
                        >
                          <Minus size={14} aria-hidden="true" />
                        </button>
                        <span className="cart-qty-val">{item.quantity}</span>
                        <button
                          type="button"
                          className="cart-qty-btn"
                          aria-label={`Increase quantity of ${item.product.name}`}
                          disabled={atStockMax}
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.selectedSize,
                              item.selectedColor,
                              item.quantity + 1
                            )
                          }
                        >
                          <Plus size={14} aria-hidden="true" />
                        </button>
                      </div>

                      <button
                        type="button"
                        className="cart-remove-btn"
                        aria-label={`Remove ${item.product.name}`}
                        onClick={() =>
                          removeFromCart(
                            item.product.id,
                            item.selectedSize,
                            item.selectedColor
                          )
                        }
                      >
                        <Trash2 size={14} aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>

                  <div className="cart-item-line-total">
                    {formatPriceEGP(item.product.price * item.quantity)}
                  </div>
                </article>
              );
            })}
          </div>

          <aside className="cart-summary" aria-label="Order summary">
            <h2 className="cart-summary-title">Order Summary</h2>

            <div className="cart-shipping-note">
              {amountToFreeShipping === 0
                ? 'Your order qualifies for complimentary shipping.'
                : `Add ${formatPriceEGP(amountToFreeShipping)} more for complimentary shipping.`}
            </div>

            <div className="cart-summary-row">
              <span>Subtotal</span>
              <span className="cart-summary-value">{formatPriceEGP(subtotal)}</span>
            </div>

            <div className="cart-summary-row">
              <span>Shipping</span>
              <span className="cart-summary-value">
                {shippingFee === 0 ? 'Complimentary' : formatPriceEGP(shippingFee)}
              </span>
            </div>

            <div className="cart-summary-total">
              <span>Total</span>
              <span data-testid="cart-total">{formatPriceEGP(total)}</span>
            </div>

            <Link to="/checkout" className="cart-checkout-btn">
              <span>Proceed to Checkout</span>
              <ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />
            </Link>

            <Link to="/collections" className="cart-continue-link">
              Continue Exploring Collection
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
};
