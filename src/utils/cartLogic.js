export const FREE_SHIPPING_THRESHOLD_EGP = 3000;
export const STANDARD_SHIPPING_FEE_EGP = 80;

export function getCartItemKey(productId, size, color) {
  return `${productId}__${size}__${color}`;
}

export function getTotalQuantityForProduct(items, productId) {
  return items
    .filter((item) => item.product.id === productId)
    .reduce((sum, item) => sum + item.quantity, 0);
}

export function addItemToCart(items, product, selectedSize, selectedColor, requestedQty = 1) {
  if (product.stock <= 0 || requestedQty <= 0) {
    return { items, addedQuantity: 0, cappedAtStock: true };
  }

  const totalExistingForProduct = getTotalQuantityForProduct(items, product.id);
  const remainingStock = Math.max(0, product.stock - totalExistingForProduct);

  if (remainingStock <= 0) {
    return { items, addedQuantity: 0, cappedAtStock: true };
  }

  const quantityToAdd = Math.min(requestedQty, remainingStock);
  const cappedAtStock = quantityToAdd < requestedQty;

  const existingIndex = items.findIndex(
    (item) =>
      item.product.id === product.id &&
      item.selectedSize === selectedSize &&
      item.selectedColor === selectedColor
  );

  if (existingIndex >= 0) {
    const updated = items.map((item, idx) =>
      idx === existingIndex
        ? { ...item, quantity: item.quantity + quantityToAdd }
        : item
    );
    return { items: updated, addedQuantity: quantityToAdd, cappedAtStock };
  }

  return {
    items: [
      ...items,
      {
        product,
        quantity: quantityToAdd,
        selectedSize,
        selectedColor,
      },
    ],
    addedQuantity: quantityToAdd,
    cappedAtStock,
  };
}

export function updateCartItemQuantity(
  items,
  productId,
  selectedSize,
  selectedColor,
  nextQuantity
) {
  const target = items.find(
    (item) =>
      item.product.id === productId &&
      item.selectedSize === selectedSize &&
      item.selectedColor === selectedColor
  );

  if (!target) {
    return { items, cappedAtStock: false };
  }

  if (nextQuantity <= 0) {
    return {
      items: items.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.selectedSize === selectedSize &&
            item.selectedColor === selectedColor
          )
      ),
      cappedAtStock: false,
    };
  }

  const otherVariantsQty = items
    .filter(
      (item) =>
        item.product.id === productId &&
        !(item.selectedSize === selectedSize && item.selectedColor === selectedColor)
    )
    .reduce((sum, item) => sum + item.quantity, 0);

  const maxAllowedForVariant = Math.max(0, target.product.stock - otherVariantsQty);
  const clampedQty = Math.min(nextQuantity, maxAllowedForVariant);
  const cappedAtStock = nextQuantity > maxAllowedForVariant;

  return {
    items: items.map((item) =>
      item.product.id === productId &&
      item.selectedSize === selectedSize &&
      item.selectedColor === selectedColor
        ? { ...item, quantity: clampedQty }
        : item
    ),
    cappedAtStock,
  };
}

export function removeCartItem(items, productId, selectedSize, selectedColor) {
  return items.filter(
    (item) =>
      !(
        item.product.id === productId &&
        item.selectedSize === selectedSize &&
        item.selectedColor === selectedColor
      )
  );
}

export function calculateCartTotals(items) {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shippingFee =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD_EGP ? 0 : STANDARD_SHIPPING_FEE_EGP;
  const total = subtotal + shippingFee;
  const amountToFreeShipping =
    subtotal === 0
      ? FREE_SHIPPING_THRESHOLD_EGP
      : Math.max(0, FREE_SHIPPING_THRESHOLD_EGP - subtotal);

  return {
    itemCount,
    subtotal,
    shippingFee,
    total,
    amountToFreeShipping,
  };
}
