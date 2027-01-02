import { Link } from 'react-router-dom';

export default function AnnouncementBar() {
  return (
    <div className="vy-announcement">
      <span aria-hidden="true" className="vy-announcement-spacer" />
      <p aria-live="polite" className="vy-announcement-rotator">
        <span className="vy-announcement-msg">Complimentary pan-India shipping on all orders</span>
        <span className="vy-announcement-msg">
          Pure cotton embroidered shirts, China collar &amp; kids wear
        </span>
      </p>
      <Link className="vy-announcement-link" to="/shipping">
        Delivery &amp; returns
      </Link>
    </div>
  );
}
