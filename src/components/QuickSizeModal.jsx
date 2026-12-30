import { useEffect, useState } from 'react';

const ADULT_SIZES = ['S', 'M', 'L', 'XL'];
const KIDS_SIZES = ['3–4 Yrs', '5–6 Yrs', '7–8 Yrs', '9–10 Yrs'];

export default function QuickSizeModal({ product, onClose, onConfirm }) {
  const [selectedSize, setSelectedSize] = useState('');
  const [showError, setShowError] = useState(false);

  useEffect(() => {
    setSelectedSize('');
    setShowError(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const isKids = product.collectionId === 'kids';
  const sizeOptions = isKids ? KIDS_SIZES : ADULT_SIZES;

  const handleConfirm = () => {
    if (!selectedSize) {
      setShowError(true);
      return;
    }
    onConfirm(product, selectedSize);
  };

  return (
    <div className="bp-search-backdrop" onClick={onClose} role="presentation">
      <div
        aria-label={`Select size for ${product.name}`}
        aria-modal="true"
        className="bp-search-modal bp-quick-size-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
      >
        <div className="dialog-top">
          <div className="bp-quick-size-header">
            <img alt={product.name} className="bp-quick-size-thumb" src={product.primaryImage} />
            <div>
              <p className="eyebrow">{product.categoryLabel}</p>
              <h2>{product.name}</h2>
              <p className="bp-pdp-related-price">{product.price}</p>
            </div>
          </div>
          <button
            aria-label="Close size selector"
            className="close-dialog"
            onClick={onClose}
            type="button"
          >
            ✕
          </button>
        </div>

        <div className="bp-pdp-sizes">
          <div className="size-heading">
            <span>
              {isKids ? 'Select Age / Size' : 'Select Size'}
              {selectedSize ? (
                <>
                  : <strong>{selectedSize}</strong>
                </>
              ) : null}
            </span>
          </div>
          <div aria-label="Available sizes" className="bp-size-pills" role="group">
            {sizeOptions.map((size) => (
              <button
                key={size}
                aria-pressed={selectedSize === size}
                className={`bp-size-pill${selectedSize === size ? ' is-selected' : ''}`}
                onClick={() => {
                  setSelectedSize(size);
                  setShowError(false);
                }}
                type="button"
              >
                {size}
              </button>
            ))}
          </div>
          {showError ? (
            <p className="bp-quick-size-error" role="alert">
              Please select a size before adding to bag.
            </p>
          ) : null}
        </div>

        <div className="bp-quick-size-actions">
          <button
            className="button bp-pdp-add-btn"
            onClick={handleConfirm}
            type="button"
          >
            Add to Bag
          </button>
        </div>
      </div>
    </div>
  );
}
