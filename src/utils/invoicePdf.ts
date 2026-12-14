import { jsPDF } from 'jspdf';
import {
  calculateGstBreakdown,
  calculateOrderSavings,
  formatOrderDate,
  type Order,
} from '../data/orders';
import { GLORYA_ORDER_EMAIL, GLORYA_WHATSAPP_DISPLAY } from '../components/SocialIcons';

function formatPdfINR(amount: number, decimals = 0): string {
  const num = Number.isFinite(amount) ? amount : 0;
  return `Rs. ${num.toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })}`;
}

/**
 * Generates and downloads a standalone, vector-sharp A4 PDF Tax Invoice
 * containing strictly the order & ordered-product details (zero storefront/catalog content).
 */
export function downloadOrderInvoicePdf(order: Order): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pageWidth = doc.internal.pageSize.getWidth(); // 210mm
  const pageHeight = doc.internal.pageSize.getHeight(); // 297mm
  const margin = 14;
  const contentWidth = pageWidth - margin * 2; // 182mm

  // Strict GLORYA 4-color palette
  const EMERALD: [number, number, number] = [6, 78, 59]; // #064E3B
  const BEIGE: [number, number, number] = [216, 195, 165]; // #D8C3A5
  const CHARCOAL: [number, number, number] = [23, 23, 23]; // #171717
  const WHITE: [number, number, number] = [255, 255, 255]; // #FFFFFF

  const gst = calculateGstBreakdown(order.subtotal);
  const { compareAtSubtotal, discountSavings, discountPercent } = calculateOrderSavings(order);

  const paymentModeLabel =
    order.paymentMethod === 'Razorpay'
      ? 'Razorpay (UPI / Card / NetBanking)'
      : order.paymentMethod === 'PhonePe'
      ? 'PhonePe UPI / Digital'
      : 'Cash on Delivery (COD)';

  let y = margin;

  // Outer clean document border on page 1
  doc.setDrawColor(...CHARCOAL);
  doc.setLineWidth(0.35);

  // =========================================================================
  // 1. HEADER BAND (Brand + Invoice Metadata)
  // =========================================================================
  doc.setFillColor(...EMERALD);
  doc.rect(margin, y, contentWidth, 24, 'F');

  doc.setTextColor(...WHITE);
  doc.setFont('times', 'bold');
  doc.setFontSize(22);
  doc.text('GLORYA', margin + 6, y + 11);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...BEIGE);
  doc.text('GLORYA ATELIER PRIVATE LIMITED · HANDCRAFTED CANDLES', margin + 6, y + 17.5);

  doc.setTextColor(...WHITE);
  doc.setFont('times', 'bold');
  doc.setFontSize(14);
  doc.text('TAX INVOICE & RECEIPT', margin + contentWidth - 6, y + 10.5, { align: 'right' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...BEIGE);
  doc.text(`Invoice No: ${order.invoiceNumber}`, margin + contentWidth - 6, y + 17.5, {
    align: 'right',
  });

  y += 24;

  // Company & Order Quick Info Strip
  doc.setFillColor(...WHITE);
  doc.setDrawColor(...CHARCOAL);
  doc.rect(margin, y, contentWidth, 24, 'S');

  doc.setTextColor(...CHARCOAL);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('SELLER DETAILS', margin + 5, y + 5.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text('New Rajendra Nagar, Raipur, Chhattisgarh 492001, India', margin + 5, y + 10.5);
  doc.text('GSTIN: 22AABCG4821K1Z5  |  State Code: 22  |  HSN: 3406', margin + 5, y + 15.2);
  doc.text(`Support: ${GLORYA_WHATSAPP_DISPLAY}  |  ${GLORYA_ORDER_EMAIL}`, margin + 5, y + 19.9);

  // Right-side order identifiers
  const rightInfoX = margin + contentWidth - 5;
  doc.setFont('helvetica', 'bold');
  doc.text(`Order ID: #${order.id}`, rightInfoX, y + 6.5, { align: 'right' });
  doc.setFont('helvetica', 'normal');
  doc.text(`Order Date: ${formatOrderDate(order.createdAt)}`, rightInfoX, y + 12, {
    align: 'right',
  });
  doc.setTextColor(...EMERALD);
  doc.setFont('helvetica', 'bold');
  doc.text(`Order Status: ${order.fulfillmentStatus.toUpperCase()}`, rightInfoX, y + 17.5, {
    align: 'right',
  });

  y += 29;

  // =========================================================================
  // 2. CUSTOMER BILLING/SHIPPING & PAYMENT METADATA (2-Column Cards)
  // =========================================================================
  const colGap = 5;
  const colW = (contentWidth - colGap) / 2;

  const addressLines = doc.splitTextToSize(
    `${order.shipping.street}, ${order.shipping.city}, ${order.shipping.state} - ${order.shipping.pinCode}`,
    colW - 10
  ) as string[];

  const paymentRows: [string, string][] = [
    ['Payment Mode', paymentModeLabel],
    ['Payment Status', order.paymentStatus],
  ];
  if (order.razorpayPaymentId) {
    paymentRows.push(['Razorpay Payment ID', order.razorpayPaymentId]);
  }
  if (order.razorpayOrderId) {
    paymentRows.push(['Razorpay Order ID', order.razorpayOrderId]);
  }
  if (!order.razorpayPaymentId && order.transactionId) {
    paymentRows.push(['Transaction Ref', order.transactionId]);
  }
  if (order.courierName || order.trackingNumber) {
    paymentRows.push([
      'Dispatch / Tracking',
      [order.courierName, order.trackingNumber].filter(Boolean).join(' · '),
    ]);
  }
  paymentRows.push(['Place of Supply', order.shipping.state]);

  const leftCardNeeded = 23 + addressLines.length * 4.2;
  const rightCardNeeded = 13 + paymentRows.length * 5.2;
  const cardHeight = Math.max(36, leftCardNeeded, rightCardNeeded);

  // Left card: Billed & Shipped To (Beige)
  doc.setFillColor(...BEIGE);
  doc.setDrawColor(...CHARCOAL);
  doc.rect(margin, y, colW, cardHeight, 'FD');

  doc.setTextColor(...EMERALD);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('BILLED & SHIPPED TO', margin + 5, y + 6);

  doc.setTextColor(...CHARCOAL);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text(order.shipping.fullName, margin + 5, y + 12);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  let addrY = y + 17;
  for (const line of addressLines) {
    doc.text(line, margin + 5, addrY);
    addrY += 4.2;
  }
  doc.text(`Mobile: +91 ${order.shipping.mobile}`, margin + 5, addrY + 1.5);
  doc.text(`Email: ${order.shipping.email}`, margin + 5, addrY + 5.8);

  // Right card: Payment & Dispatch Details (White)
  const rightColX = margin + colW + colGap;
  doc.setFillColor(...WHITE);
  doc.setDrawColor(...CHARCOAL);
  doc.rect(rightColX, y, colW, cardHeight, 'FD');

  doc.setTextColor(...EMERALD);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('PAYMENT & DISPATCH DETAILS', rightColX + 5, y + 6);

  let payY = y + 12;
  for (const [label, value] of paymentRows) {
    doc.setTextColor(...CHARCOAL);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.text(label, rightColX + 5, payY);

    doc.setFont('helvetica', 'bold');
    if (label === 'Payment Status') {
      doc.setTextColor(...EMERALD);
    }
    const maxValWidth = colW - 36;
    const fittedVal = doc.splitTextToSize(value, maxValWidth) as string[];
    doc.text(fittedVal[0] || value, rightColX + colW - 5, payY, { align: 'right' });
    payY += 5.2;
  }

  y += cardHeight + 7;

  // =========================================================================
  // 3. ITEMIZED ORDERED PRODUCTS TABLE
  // =========================================================================
  const colIdxX = margin + 3;
  const colProdX = margin + 12;
  const colQtyX = margin + 108;
  const colMrpX = margin + 132;
  const colUnitX = margin + 157;
  const colTotalX = margin + contentWidth - 4;

  const drawTableHeader = (topY: number) => {
    doc.setFillColor(...CHARCOAL);
    doc.rect(margin, topY, contentWidth, 9, 'F');
    doc.setTextColor(...WHITE);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    doc.text('#', colIdxX, topY + 6);
    doc.text('ORDERED PRODUCT & DETAILS', colProdX, topY + 6);
    doc.text('QTY', colQtyX, topY + 6, { align: 'center' });
    doc.text('MRP', colMrpX, topY + 6, { align: 'right' });
    doc.text('UNIT PRICE', colUnitX, topY + 6, { align: 'right' });
    doc.text('LINE TOTAL', colTotalX, topY + 6, { align: 'right' });
    return topY + 9;
  };

  y = drawTableHeader(y);

  order.items.forEach((item, index) => {
    const mrp =
      item.originalUnitPrice && item.originalUnitPrice > item.unitPrice
        ? item.originalUnitPrice
        : item.unitPrice;

    const metaParts = [
      item.collection,
      item.variant ? `Fragrance: ${item.variant}` : null,
      item.netWeight ? `Weight: ${item.netWeight}` : null,
    ].filter(Boolean);

    const nameLines = doc.splitTextToSize(item.name, 88) as string[];
    const metaLines = doc.splitTextToSize(metaParts.join(' · '), 88) as string[];
    const rowHeight = Math.max(12, 5 + nameLines.length * 4.2 + metaLines.length * 3.6);

    if (y + rowHeight > pageHeight - 62) {
      doc.addPage();
      y = margin;
      y = drawTableHeader(y);
    }

    doc.setFillColor(...WHITE);
    doc.setDrawColor(...CHARCOAL);
    doc.rect(margin, y, contentWidth, rowHeight, 'S');

    doc.setTextColor(...CHARCOAL);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.text(String(index + 1), colIdxX, y + 5.8);

    doc.setFont('helvetica', 'bold');
    let textY = y + 5.5;
    for (const line of nameLines) {
      doc.text(line, colProdX, textY);
      textY += 4.2;
    }

    doc.setTextColor(...EMERALD);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.4);
    for (const line of metaLines) {
      doc.text(line, colProdX, textY);
      textY += 3.6;
    }

    doc.setTextColor(...CHARCOAL);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.text(String(item.quantity), colQtyX, y + 6, { align: 'center' });
    doc.text(formatPdfINR(mrp), colMrpX, y + 6, { align: 'right' });
    doc.text(formatPdfINR(item.unitPrice), colUnitX, y + 6, { align: 'right' });

    doc.setFont('helvetica', 'bold');
    doc.text(formatPdfINR(item.unitPrice * item.quantity), colTotalX, y + 6, { align: 'right' });

    y += rowHeight;
  });

  y += 7;

  // =========================================================================
  // 4. GIFT NOTE (LEFT) + GST & GRAND TOTAL SUMMARY (RIGHT)
  // =========================================================================
  const summaryRows: { label: string; value: string; highlight?: boolean; divider?: boolean }[] = [];
  if (discountSavings > 0) {
    summaryRows.push({ label: 'MRP Total', value: formatPdfINR(compareAtSubtotal) });
    summaryRows.push({
      label: `Discount Savings (${discountPercent}% OFF)`,
      value: `- ${formatPdfINR(discountSavings)}`,
      highlight: true,
    });
  }
  summaryRows.push({
    label: 'Taxable Value',
    value: formatPdfINR(gst.taxableValue, 2),
    divider: discountSavings > 0,
  });
  summaryRows.push({
    label: 'CGST @ 9%',
    value: formatPdfINR(gst.cgst, 2),
  });
  summaryRows.push({
    label: 'SGST @ 9%',
    value: formatPdfINR(gst.sgst, 2),
  });
  summaryRows.push({
    label: 'Subtotal (Incl. 18% GST)',
    value: formatPdfINR(order.subtotal),
    divider: true,
  });
  summaryRows.push({
    label: 'Pan-India Shipping',
    value: order.shippingFee === 0 ? 'Complimentary' : formatPdfINR(order.shippingFee),
  });

  const summaryBoxW = 84;
  const summaryBoxX = margin + contentWidth - summaryBoxW;
  const summaryBodyH = 8 + summaryRows.length * 5.6;
  const grandTotalH = 10.5;
  const totalSummaryH = summaryBodyH + grandTotalH;

  if (y + totalSummaryH + 26 > pageHeight - margin) {
    doc.addPage();
    y = margin;
  }

  // Optional Holiday Gift Note card on left
  if (order.giftNote) {
    const noteW = contentWidth - summaryBoxW - 6;
    const noteLines = doc.splitTextToSize(`"${order.giftNote}"`, noteW - 10) as string[];
    const noteH = Math.max(20, 12 + noteLines.length * 4.5);

    doc.setFillColor(...BEIGE);
    doc.setDrawColor(...CHARCOAL);
    doc.rect(margin, y, noteW, noteH, 'FD');

    doc.setTextColor(...EMERALD);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.text('COMPLIMENTARY HOLIDAY GIFT NOTE', margin + 5, y + 6);

    doc.setTextColor(...CHARCOAL);
    doc.setFont('times', 'italic');
    doc.setFontSize(10);
    let noteY = y + 12;
    for (const line of noteLines) {
      doc.text(line, margin + 5, noteY);
      noteY += 4.5;
    }
  }

  // Right GST & Totals Box
  doc.setFillColor(...WHITE);
  doc.setDrawColor(...CHARCOAL);
  doc.rect(summaryBoxX, y, summaryBoxW, summaryBodyH, 'FD');

  let sumY = y + 6;
  for (const row of summaryRows) {
    if (row.divider) {
      doc.setDrawColor(...BEIGE);
      doc.line(summaryBoxX + 4, sumY - 3.6, summaryBoxX + summaryBoxW - 4, sumY - 3.6);
      doc.setDrawColor(...CHARCOAL);
    }
    doc.setFont('helvetica', row.highlight ? 'bold' : 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(...(row.highlight ? EMERALD : CHARCOAL));
    doc.text(row.label, summaryBoxX + 4.5, sumY);
    doc.text(row.value, summaryBoxX + summaryBoxW - 4.5, sumY, { align: 'right' });
    sumY += 5.6;
  }

  // Grand Total dark bar
  doc.setFillColor(...CHARCOAL);
  doc.rect(summaryBoxX, y + summaryBodyH, summaryBoxW, grandTotalH, 'F');
  doc.setTextColor(...WHITE);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.8);
  doc.text('GRAND TOTAL', summaryBoxX + 4.5, y + summaryBodyH + 6.8);
  doc.text(formatPdfINR(order.grandTotal), summaryBoxX + summaryBoxW - 4.5, y + summaryBodyH + 6.8, {
    align: 'right',
  });

  y += totalSummaryH + 10;

  // =========================================================================
  // 5. DECLARATION & AUTHORIZED SIGNATORY FOOTER
  // =========================================================================
  doc.setDrawColor(...CHARCOAL);
  doc.line(margin, y, margin + contentWidth, y);
  y += 5.5;

  doc.setTextColor(...CHARCOAL);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.6);
  const declLines = doc.splitTextToSize(
    'Declaration: Certified that the particulars given above are true and correct. All product prices are inclusive of 18% Goods and Services Tax (9% CGST + 9% SGST). For support, write to gloryacandle@gmail.com or visit https://www.gloryacandles.com.',
    112
  ) as string[];
  let declY = y;
  for (const line of declLines) {
    doc.text(line, margin, declY);
    declY += 3.8;
  }

  doc.setFont('times', 'italic');
  doc.setFontSize(11);
  doc.text('For GLORYA Candles', margin + contentWidth, y + 1.5, { align: 'right' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.4);
  doc.text('Authorized Signatory · Computer Generated Tax Invoice', margin + contentWidth, y + 6.5, {
    align: 'right',
  });

  const safeInvoiceNo = order.invoiceNumber.replace(/[^A-Za-z0-9_-]/g, '');
  doc.save(`GLORYA-Invoice-${safeInvoiceNo || order.id}.pdf`);
}
