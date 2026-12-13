import { BIZ } from "./business";
import { SITE } from "@/lib/site";
import { formatINR } from "@/lib/format";

export interface PolicySection { heading: string; body: (string | string[])[] }
export interface Policy { slug: string; title: string; intro: string; sections: PolicySection[] }

// General starting drafts, not legal advice. Have them reviewed against your real practice before launch.
export const policies: Policy[] = [
  { slug: "shipping-policy", title: "Shipping Policy", intro: "This policy explains how Evernue ships physical products and how digital products are delivered.", sections: [
    { heading: "Order processing", body: [`Orders are processed within ${BIZ.processingTime} business days after payment is confirmed or, for cash on delivery, after order confirmation.`, "Orders placed on weekends or public holidays are processed on the next working day."] },
    { heading: "Delivery time and areas", body: [`Estimated delivery is ${BIZ.deliveryTime} business days, depending on your location and the courier partner.`, `We currently deliver to ${BIZ.serviceableAreas}. Enter your PIN code at checkout to confirm availability.`] },
    { heading: "Shipping charges", body: [`Shipping is free on physical orders of ${formatINR(SITE.freeShippingMin)} and above.`, `For physical orders below ${formatINR(SITE.freeShippingMin)}, a shipping charge of ${formatINR(SITE.flatShipping)} applies and is shown before you pay.`, "Shipping is calculated only on physical items. Digital products never carry a shipping charge."] },
    { heading: "Digital products", body: ["E-books and downloadable files are delivered instantly after payment is verified. You can find them in My Digital Library in your account.", "No delivery address is needed for orders that contain only digital products."] },
    { heading: "Tracking your order", body: ["Once your order ships, we send the tracking details by email and SMS. You can also check progress on the Track Order page."] },
    { heading: "Delays and delivery problems", body: [`Courier delays can happen during sales, festivals or bad weather. If your order is late, contact us at ${BIZ.supportEmail}.`, "Please make sure your address and phone number are correct. Orders returned because of wrong or unreachable details may be charged re-shipping."] },
  ] },
  { slug: "return-refund-policy", title: "Return & Refund Policy", intro: "We want you to be happy with every order. This policy explains when you can return an item and how refunds work.", sections: [
    { heading: "Returns for physical products", body: [[`You can request a return within ${BIZ.returnWindow} days of delivery.`, "The item must be unused, in its original packaging, with tags and any accessories included.", "[LIST ANY NON-RETURNABLE ITEMS, for example items that cannot be returned for hygiene reasons.]"]] },
    { heading: "Damaged, defective or wrong items", body: [`If you receive a damaged, defective or incorrect item, tell us within ${BIZ.damagedReportWindow} of delivery at ${BIZ.supportEmail} with your order ID and clear photos.`, "We will arrange a replacement or a refund after checking the details."] },
    { heading: "Digital products", body: ["Because e-books and downloads are delivered instantly, they are generally [NOT REFUNDABLE / REFUNDABLE UNDER THESE CONDITIONS].", "If a file is corrupted or you cannot download it, contact us and we will fix it or issue a refund."] },
    { heading: "Cancellations", body: ["You can cancel an order before it ships from your account or by contacting us. Orders that have already shipped follow the return process."] },
    { heading: "How refunds work", body: [[`Approved refunds go to your original payment method within ${BIZ.refundTime} business days after we receive and check the item.`, "For cash on delivery orders, we refund by bank transfer or UPI to the details you give us.", "Shipping charges are [REFUNDABLE / NON-REFUNDABLE] unless the item was damaged or incorrect."]] },
    { heading: "How to start a return", body: [`Email ${BIZ.supportEmail} with your order ID and reason, or use the contact form. We will reply with the next steps.`] },
  ] },
  { slug: "privacy-policy", title: "Privacy Policy", intro: "This policy explains what personal information Evernue collects, why we collect it, and how we protect it.", sections: [
    { heading: "Information we collect", body: [["Details you give us: name, mobile number, email, delivery address and order history.", "Account details such as your password, which is stored in protected form.", "Technical data such as device, browser and pages visited, collected through cookies and similar tools."]] },
    { heading: "Payments", body: [`Payments are handled by our payment gateway, ${BIZ.gateway}. We do not store your card, UPI or net banking details on our servers.`] },
    { heading: "How we use your information", body: [["To process and deliver orders, and to give access to your digital library.", "To send order updates, receipts and support replies.", "To improve the store and, with your consent, to send offers and newsletters. You can unsubscribe at any time."]] },
    { heading: "Who we share it with", body: ["Delivery partners, the payment gateway, and email and hosting providers, only as needed to run your order.", "We do not sell your personal information."] },
    { heading: "Cookies", body: ["We use cookies and similar storage to keep you signed in, remember your cart and wishlist, and understand how the store is used. You can control cookies in your browser settings."] },
    { heading: "Your choices and rights", body: ["You can view or update your details in your account, ask us to correct or delete your data, or withdraw consent for marketing, as allowed under applicable Indian law.", `To make a request or raise a concern, contact ${BIZ.grievanceOfficer} at ${BIZ.supportEmail}.`] },
    { heading: "Retention, security and changes", body: ["We keep information only as long as needed for orders, legal and accounting requirements. We use reasonable safeguards, but no online service is completely secure.", "We may update this policy and will show the new date at the top of this page."] },
  ] },
  { slug: "terms-and-conditions", title: "Terms & Conditions", intro: "By using evernue.in you agree to these terms. Please read them before placing an order.", sections: [
    { heading: "Using the store", body: ["You must be able to enter a legal contract under Indian law to place an order. You are responsible for keeping your account details secure and for the information you give us."] },
    { heading: "Products and pricing", body: ["Prices are in Indian rupees. We work to keep descriptions, images and prices accurate, but errors can happen. If we find one, we may cancel the order and refund you in full.", "Product images are for illustration and the real item may vary slightly in colour or finish."] },
    { heading: "Orders and payment", body: ["An order is confirmed only after we accept it. We may cancel orders for stock, pricing or payment reasons.", "Payments are processed through our payment gateway. Your digital product access is granted after payment is verified."] },
    { heading: "Shipping, returns and refunds", body: ["These are covered in our Shipping Policy and Return & Refund Policy, which form part of these terms."] },
    { heading: "Digital products", body: ["E-books and downloads are licensed to you for personal use only. You may not copy, resell, share or publish them.", "Download links are for your account only and may expire; you can generate a new link from My Digital Library."] },
    { heading: "Intellectual property", body: ["All content on the site, including the logo, text, designs and images, belongs to Evernue or its licensors and may not be used without permission."] },
    { heading: "Liability", body: ["To the extent allowed by law, Evernue is not liable for indirect or consequential loss. Our liability for any order is limited to the amount you paid for it."] },
    { heading: "Governing law and contact", body: [`These terms are governed by the laws of India, and the courts at ${BIZ.jurisdiction} have jurisdiction.`, `We may update these terms from time to time. For questions, contact ${BIZ.supportEmail}.`] },
  ] },
];

export const getPolicy = (slug: string) => policies.find((p) => p.slug === slug)!;

export const faqs = [
  { group: "Orders and shipping", items: [
    ["How long will my order take to arrive?", `Delivery usually takes ${BIZ.deliveryTime} business days. You will get tracking details by email and SMS once your order ships.`],
    ["Is shipping free?", `Shipping is free on physical orders of ${formatINR(SITE.freeShippingMin)} and above. Below that, a charge of ${formatINR(SITE.flatShipping)} applies. Digital products have no shipping charge.`],
    ["Can I cancel my order?", "Yes, before it ships. Cancel from your account or contact us."] ] },
  { group: "Payments", items: [
    ["Which payment methods do you accept?", "UPI, credit and debit cards, net banking and, for physical orders, cash on delivery."],
    ["Is it safe to pay on Evernue?", "Payments are processed on our payment gateway’s secure page. We never store your card or UPI details."],
    ["Why is cash on delivery unavailable for my cart?", "Cash on delivery works only for physical items. If your cart has an e-book, please pay online."] ] },
  { group: "Returns and refunds", items: [
    ["What is your return policy?", `You can return eligible physical items within ${BIZ.returnWindow} days of delivery. See the Return & Refund Policy for details.`],
    ["When will I get my refund?", `Approved refunds reach your original payment method within ${BIZ.refundTime} business days after we check the returned item.`] ] },
  { group: "E-books and digital products", items: [
    ["How do I get my e-book?", "After payment is verified, your e-book appears in My Digital Library in your account and you can download it right away."],
    ["Can I download it again?", "Yes. You can download your purchased e-books again from My Digital Library at any time."],
    ["Do I need to enter an address for e-books?", "No. Orders with only digital products do not need a shipping address."] ] },
];
