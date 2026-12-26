import { createContext, useCallback, useContext, useEffect, useState } from 'react';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [savedIds, setSavedIds] = useState([]);
  const [bagCount, setBagCount] = useState(0);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(''), 2800);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const toggleSave = useCallback((id, title) => {
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      setToastMessage(exists ? `Removed ${title} from saved` : `Saved ${title}`);
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  }, []);

  const addToBag = useCallback((title) => {
    setBagCount((prev) => prev + 1);
    setToastMessage(`Added ${title} to your bag`);
  }, []);

  return (
    <StoreContext.Provider
      value={{
        savedIds,
        savedCount: savedIds.length,
        bagCount,
        toastMessage,
        toggleSave,
        addToBag,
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
