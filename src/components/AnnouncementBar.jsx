import { Link } from 'react-router-dom';

export default function AnnouncementBar() {
  return (
    <div className="announcement">
      <span aria-hidden="true" className="announcement-spacer"></span>
      <p aria-live="polite" className="announcement-rotator">
        <span className="announcement-msg">Save Min 50% on all orders and get free shipping</span>
        <span className="announcement-msg">
          10% off up to Rs 150! Use code: BUMPER10 | Min Order value Rs 1549
        </span>
      </p>
      <Link className="announcement-link" to="/shipping">
        Delivery &amp; returns
      </Link>
    </div>
  );
}
