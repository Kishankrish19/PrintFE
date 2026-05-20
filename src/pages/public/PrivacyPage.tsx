import { useSeo } from '../../hooks/useSeo';

export default function PrivacyPage() {
  useSeo({
    title: 'Privacy | Printing3D Studio',
    description: 'Read the privacy policy for Printing3D Studio and learn how your data is handled.',
    url: window.location.href,
  });

  return (
    <div className="page-content">
      <section className="section">
        <div className="section-header">
          <span className="eyebrow">Legal</span>
          <h1>Privacy policy</h1>
        </div>
        <div className="card">
          <p>Your privacy is important to us. We collect only the information needed to process orders, handle authentication, and create a secure shopping experience.</p>
          <p>We never share your personal data with third parties except when required to fulfill orders and comply with applicable laws.</p>
        </div>
      </section>
    </div>
  );
}
