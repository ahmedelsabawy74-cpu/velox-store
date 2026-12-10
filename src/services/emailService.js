
import emailjs from '@emailjs/browser';
import { formatPriceEGP } from '../utils/formatters';

export async function sendOrderEmail({
  customer,
  items,
  subtotal,
  shippingFee,
  total,
  orderReference,
}) {
  const orderItems = items.map((item, index) => `
${index + 1}. ${item.product.name}
Quantity: ${item.quantity}
Size: ${item.selectedSize}
Color: ${item.selectedColor}
Price: ${formatPriceEGP(item.product.price * item.quantity)}
  `).join('\n');

  const templateParams = {
    order_reference: orderReference || 'New Order',

    customer_name: customer.fullName,
    customer_phone: customer.phone,
    customer_email: customer.email || 'Not provided',
    customer_city: customer.city,
    customer_address: customer.address,
    order_notes: customer.notes || 'No notes',

    order_items: orderItems,

    subtotal: formatPriceEGP(subtotal),

    shipping: shippingFee === 0
      ? 'Complimentary'
      : formatPriceEGP(shippingFee),

    total: formatPriceEGP(total),
  };

  return emailjs.send(
    import.meta.env.VITE_EMAILJS_SERVICE_ID,
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
    templateParams,
    {
      publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
    }
  );
}
