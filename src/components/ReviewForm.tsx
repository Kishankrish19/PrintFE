import { useState, type FormEvent } from 'react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { addReview } from '../api/reviews';

export type ReviewFormProps = {
  productId: string;
};

export function ReviewForm({ productId }: ReviewFormProps) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('submitting');
    setMessage('');

    try {
      await addReview(productId, { rating, comment, product_id: productId });
      setStatus('success');
      setMessage('Review submitted successfully.');
      setComment('');
    } catch {
      setStatus('error');
      setMessage('Unable to submit review.');
    }
  }

  return (
    <section className="section">
      <div className="section-header">
        <span className="eyebrow">Reviews</span>
        <h2>Share your experience</h2>
      </div>
      <form className="review-form" onSubmit={handleSubmit}>
        <label className="field">
          <span className="field-label">Rating</span>
          <select className="field-input" value={rating} onChange={(event) => setRating(Number(event.target.value))}>
            {[5, 4, 3, 2, 1].map((value) => (
              <option key={value} value={value}>
                {value} stars
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span className="field-label">Comment</span>
          <textarea
            className="field-input"
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            rows={4}
            required
          />
        </label>
        <div className="form-footer">
          <Button type="submit">Submit review</Button>
        </div>
        {message && <p className={status === 'success' ? 'status-success' : 'status-error'}>{message}</p>}
      </form>
    </section>
  );
}
