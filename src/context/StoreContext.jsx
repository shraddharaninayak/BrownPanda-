import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { ALL_PRODUCTS } from '../data/collections';

const StoreContext = createContext(null);

const SAVED_STORAGE_KEY = 'bp_saved_ids_v1';
const BAG_STORAGE_KEY = 'bp_bag_items_v1';

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [savedIds, setSavedIds] = useState(() => {
    const stored = readStorage(SAVED_STORAGE_KEY, []);
    return Array.isArray(stored) ? stored : [];
  });
  const [bagItems, setBagItems] = useState(() => {
    const stored = readStorage(BAG_STORAGE_KEY, []);
    return Array.isArray(stored) ? stored : [];
  });
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage errors
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bagItems));
    } catch {
      // Ignore storage errors
    }
  }, [bagItems]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(''), 2800);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const toggleSave = useCallback((id, title) => {
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      setToastMessage(exists ? `Removed ${title} from wishlist` : `Saved ${title} to wishlist`);
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  }, []);

  const addToBag = useCallback((productOrTitle, options = {}) => {
    const { size = '', quantity = 1 } = options;
    const qty = Math.max(1, Number(quantity) || 1);
    const matchedProduct =
      typeof productOrTitle === 'string'
        ? ALL_PRODUCTS.find((p) => p.name === productOrTitle) || {
            id: `custom--${productOrTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
            slug: '',
            collectionId: '',
            name: productOrTitle,
            categoryLabel: 'Brown Panda',
            price: '₹999',
            primaryImage: '/images/brown-panda-logo-mark.png',
          }
        : productOrTitle;

    const lineId = size ? `${matchedProduct.id}__${size}` : matchedProduct.id;

    setBagItems((prev) => {
      const existing = prev.find((item) => item.id === lineId);
      if (existing) {
        return prev.map((item) =>
          item.id === lineId ? { ...item, quantity: item.quantity + qty } : item
        );
      }
      return [
        ...prev,
        {
          id: lineId,
          productId: matchedProduct.id,
          slug: matchedProduct.slug,
          collectionId: matchedProduct.collectionId,
          name: matchedProduct.name,
          categoryLabel: matchedProduct.categoryLabel,
          size,
          price: matchedProduct.price || '₹999',
          primaryImage: matchedProduct.primaryImage,
          quantity: qty,
        },
      ];
    });
    setToastMessage(
      size
        ? `Added ${matchedProduct.name} (${size}) to your bag`
        : `Added ${matchedProduct.name} to your bag`
    );
  }, []);

  const updateBagQuantity = useCallback((id, delta) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromBag = useCallback((id) => {
    setBagItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearBag = useCallback(() => {
    setBagItems([]);
  }, []);

  const bagCount = useMemo(
    () => bagItems.reduce((sum, item) => sum + (item.quantity || 1), 0),
    [bagItems]
  );

  return (
    <StoreContext.Provider
      value={{
        savedIds,
        savedCount: savedIds.length,
        bagItems,
        bagCount,
        toastMessage,
        toggleSave,
        addToBag,
        updateBagQuantity,
        removeFromBag,
        clearBag,
      }}
    >
      {children}
      {toastMessage ? (
        <div className="toast" role="status" aria-live="polite">
          {toastMessage}
        </div>
      ) : null}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
