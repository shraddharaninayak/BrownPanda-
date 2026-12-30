import { Link } from 'react-router-dom';

export default function AnnouncementBar() {
  return (
    <div className="announcement">
      <span aria-hidden="true" className="announcement-spacer"></span>
      <p aria-live="polite" className="announcement-rotator">
        <span className="announcement-msg">Complimentary pan-India shipping on all orders</span>
        <span className="announcement-msg">
          Pure cotton embroidered shirts, China collar &amp; kids wear
        </span>
      </p>
      <Link className="announcement-link" to="/shipping">
        Delivery &amp; returns
      </Link>
    </div>
  );
}
