"use client";

export default function ReturnRefundPolicy() {
  return (
    <main className="min-h-screen bg-white">
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">
            Return & Refund Policy
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Effective Date: <span className="font-medium">January 1, 2025</span>
            {" • "}
            Last Updated: <span className="font-medium">January 1, 2025</span>
          </p>
          <p className="mt-3 text-gray-700">
            Thank you for shopping with us! We want you to be completely
            satisfied with your purchase. Please read our Return & Refund Policy
            carefully to understand your rights and responsibilities.
          </p>
        </header>

        {/* Quick Nav */}
        <nav aria-label="Table of contents" className="mb-10">
          <ul className="grid sm:grid-cols-2 gap-2 text-sm">
            {[
              ["1. Eligibility for Returns", "#eligibility"],
              ["2. Non-Returnable Items", "#non-returnable"],
              ["3. Return Process", "#return-process"],
              ["4. Refund Process", "#refund-process"],
              ["5. Late or Missing Refunds", "#late-refunds"],
              ["6. Exchanges", "#exchanges"],
              ["7. Damaged or Defective Items", "#damaged-items"],
              ["8. Shipping Costs", "#shipping-costs"],
              ["9. Changes to This Policy", "#changes"],
            ].map(([label, href]) => (
              <li key={href}>
                <a
                  href={href}
                  className="inline-flex items-center rounded-lg border border-gray-200 px-3 py-2 hover:bg-gray-50"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Sections */}
        <section id="eligibility" className="prose prose-gray max-w-none">
          <h2>1. Eligibility for Returns</h2>
          <p>
            We accept returns within <strong>7–14 days</strong> of the delivery
            date. To be eligible for a return:
          </p>
          <ul>
            <li>
              The item must be unused, unworn, and in its original condition.
            </li>
            <li>
              It must be in the original packaging, including tags, manuals, and
              accessories.
            </li>
            <li>
              You must provide a valid proof of purchase (order number, invoice,
              etc.).
            </li>
          </ul>
        </section>

        <section
          id="non-returnable"
          className="prose prose-gray max-w-none mt-10"
        >
          <h2>2. Non-Returnable Items</h2>
          <ul>
            <li>Gift cards or digital downloads</li>
            <li>Personalized or customized products</li>
            <li>Perishable goods (e.g., food, flowers)</li>
            <li>Health and hygiene products (e.g., undergarments, skincare)</li>
          </ul>
        </section>

        <section
          id="return-process"
          className="prose prose-gray max-w-none mt-10"
        >
          <h2>3. Return Process</h2>
          <p>To initiate a return, please follow these steps:</p>
          <ol>
            <li>Contact our support team within the return window.</li>
            <li>Provide order details and reason for return.</li>
            <li>
              Pack the product securely in its original packaging and ship it to
              the address provided by our team.
            </li>
          </ol>
        </section>

        <section
          id="refund-process"
          className="prose prose-gray max-w-none mt-10"
        >
          <h2>4. Refund Process</h2>
          <p>
            Once we receive and inspect the returned item, we will notify you of
            the approval or rejection of your refund.
          </p>
          <p>
            Approved refunds will be processed to your original payment method
            within <strong>7–10 business days</strong>.
          </p>
        </section>

        <section
          id="late-refunds"
          className="prose prose-gray max-w-none mt-10"
        >
          <h2>5. Late or Missing Refunds</h2>
          <p>If you haven’t received your refund after the stated period:</p>
          <ul>
            <li>Check your bank account or card statement.</li>
            <li>
              Contact your bank or credit card provider (processing times vary).
            </li>
            <li>If the issue persists, contact us for further assistance.</li>
          </ul>
        </section>

        <section id="exchanges" className="prose prose-gray max-w-none mt-10">
          <h2>6. Exchanges</h2>
          <p>
            We only replace defective or damaged items. If you need to exchange
            an item for the same product, contact us.
          </p>
        </section>

        <section
          id="damaged-items"
          className="prose prose-gray max-w-none mt-10"
        >
          <h2>7. Damaged or Defective Items</h2>
          <p>
            If you receive a damaged or defective product, please report it to
            us within <strong>48 hours</strong> of delivery with pictures and
            order details. We will arrange a replacement or refund.
          </p>
        </section>

        <section
          id="shipping-costs"
          className="prose prose-gray max-w-none mt-10"
        >
          <h2>8. Shipping Costs</h2>
          <p>
            Customers are responsible for return shipping costs unless the item
            was defective or incorrect. Original shipping charges are
            non-refundable.
          </p>
        </section>

        <section id="changes" className="prose prose-gray max-w-none mt-10">
          <h2>9. Changes to This Policy</h2>
          <p>
            We may update this Return & Refund Policy from time to time. Any
            changes will be posted on this page with an updated “Last Updated”
            date.
          </p>
        </section>

        {/* Footer Note */}
        <p className="mt-12 text-xs text-gray-500">
          This template is provided for general informational purposes and does
          not constitute legal advice. Consult a legal professional to ensure
          compliance with applicable laws.
        </p>
      </section>
    </main>
  );
}
