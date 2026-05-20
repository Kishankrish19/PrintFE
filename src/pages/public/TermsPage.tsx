import { useSeo } from '../../hooks/useSeo';

export default function TermsPage() {
  useSeo({
    title: 'Terms | Printing3D Studio',
    description: 'Review the terms of service for Printing3D Studio.',
    url: window.location.href,
  });

  return (
    <div className="page-content">
      <section className="section">
        <div className="section-header">
          <span className="eyebrow">Legal</span>
          <h1>Terms of service</h1>
        </div>
        <div className="card">
          <p>Printing3D Studio is a premium 3D printing storefront platform. By using this website, you agree to our policies and licensing terms.</p>
          <p>Please ensure you read all terms carefully before placing an order.</p>
        </div>
      </section>
    </div>
  );
}
