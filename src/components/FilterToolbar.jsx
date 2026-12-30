import { useEffect, useRef, useState } from 'react';

function FilterDropdown({ label, value, options, onChange, align = 'left' }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (event) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const activeOption = options.find((opt) => opt.value === value) || options[0];
  const isFiltered = value !== 'all' && value !== 'featured';

  return (
    <div
      className={`bp-dd${open ? ' is-open' : ''}${isFiltered ? ' is-filtered' : ''}`}
      ref={wrapRef}
    >
      <button
        aria-expanded={open}
        aria-haspopup="listbox"
        className="bp-dd-trigger"
        onClick={() => setOpen((prev) => !prev)}
        type="button"
      >
        <span className="bp-dd-label">{label}</span>
        {isFiltered ? <span className="bp-dd-val">: {activeOption?.label}</span> : null}
        <svg
          aria-hidden="true"
          className="bp-dd-chevron"
          fill="none"
          height="12"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.75"
          viewBox="0 0 24 24"
          width="12"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      <ul
        aria-label={label}
        className={`bp-dd-menu${align === 'right' ? ' bp-dd-menu--right' : ''}`}
        role="listbox"
      >
        {options.map((opt) => {
          const isSelected = opt.value === value;
          return (
            <li key={opt.value} role="option" aria-selected={isSelected}>
              <button
                className={`bp-dd-option${isSelected ? ' is-selected' : ''}`}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                type="button"
              >
                <span>{opt.label}</span>
                {isSelected ? <span aria-hidden="true">✓</span> : null}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function FilterToolbar({
  filters,
  onChange,
  onClear,
  availableColors = [],
  showProductType = true,
  showCategory = true,
  categoryOptions = [
    { value: 'all', label: 'All Categories' },
    { value: 'embroidered-shirts', label: 'Embroidered Shirts' },
    { value: 'china-collar', label: 'China Collar' },
    { value: 'kids', label: 'Kids Collection' },
  ],
  contextType = 'all',
  totalCount = 0,
}) {
  const effectiveType =
    filters.category === 'kids' || contextType === 'kids'
      ? 'kids'
      : filters.productType === 'kids'
        ? 'kids'
        : filters.category === 'embroidered-shirts' ||
            filters.category === 'china-collar' ||
            filters.productType === 'adults' ||
            contextType === 'adults'
          ? 'adults'
          : 'all';

  const sizeOptions =
    effectiveType === 'kids'
      ? [
          { value: 'all', label: 'All Ages' },
          { value: '3–4 Yrs', label: '3–4 Yrs' },
          { value: '5–6 Yrs', label: '5–6 Yrs' },
          { value: '7–8 Yrs', label: '7–8 Yrs' },
          { value: '9–10 Yrs', label: '9–10 Yrs' },
        ]
      : effectiveType === 'adults'
        ? [
            { value: 'all', label: 'All Sizes' },
            { value: 'S', label: 'S' },
            { value: 'M', label: 'M' },
            { value: 'L', label: 'L' },
            { value: 'XL', label: 'XL' },
          ]
        : [
            { value: 'all', label: 'All Sizes' },
            { value: 'S', label: 'Adult: S' },
            { value: 'M', label: 'Adult: M' },
            { value: 'L', label: 'Adult: L' },
            { value: 'XL', label: 'Adult: XL' },
            { value: '3–4 Yrs', label: 'Kids: 3–4 Yrs' },
            { value: '5–6 Yrs', label: 'Kids: 5–6 Yrs' },
            { value: '7–8 Yrs', label: 'Kids: 7–8 Yrs' },
            { value: '9–10 Yrs', label: 'Kids: 9–10 Yrs' },
          ];

  const colorOptions = [
    { value: 'all', label: 'All Colours' },
    ...availableColors.map((c) => ({ value: c, label: c })),
  ];

  const hasActiveFilters =
    filters.productType !== 'all' ||
    filters.category !== 'all' ||
    filters.size !== 'all' ||
    filters.color !== 'all' ||
    filters.priceRange !== 'all' ||
    filters.sortBy !== 'featured';

  return (
    <div aria-label="Product filters and sorting" className="bp-toolbar">
      <div className="bp-toolbar-left">
        {showProductType ? (
          <FilterDropdown
            label="Product Type"
            onChange={(val) => onChange({ productType: val, size: 'all' })}
            options={[
              { value: 'all', label: 'All' },
              { value: 'adults', label: 'Adults' },
              { value: 'kids', label: 'Kids' },
              { value: 'shirts', label: 'Shirts' },
            ]}
            value={filters.productType}
          />
        ) : null}

        {showCategory ? (
          <FilterDropdown
            label="Category"
            onChange={(val) => onChange({ category: val, size: 'all' })}
            options={categoryOptions}
            value={filters.category}
          />
        ) : null}

        <FilterDropdown
          label="Size"
          onChange={(val) => onChange({ size: val })}
          options={sizeOptions}
          value={filters.size}
        />

        {availableColors.length > 1 ? (
          <FilterDropdown
            label="Colour"
            onChange={(val) => onChange({ color: val })}
            options={colorOptions}
            value={filters.color}
          />
        ) : null}

        <FilterDropdown
          label="Price"
          onChange={(val) => onChange({ priceRange: val })}
          options={[
            { value: 'all', label: 'All Prices' },
            { value: 'under-1000', label: 'Under ₹1,000' },
            { value: '1000-plus', label: '₹1,000 & Above' },
          ]}
          value={filters.priceRange}
        />

        {hasActiveFilters ? (
          <button className="bp-clear-filters" onClick={onClear} type="button">
            Clear Filters
          </button>
        ) : null}
      </div>

      <div className="bp-toolbar-right">
        <span className="bp-toolbar-count">
          {totalCount} {totalCount === 1 ? 'Style' : 'Styles'}
        </span>
        <FilterDropdown
          align="right"
          label="Sort By"
          onChange={(val) => onChange({ sortBy: val })}
          options={[
            { value: 'featured', label: 'Featured' },
            { value: 'price-asc', label: 'Price: Low to High' },
            { value: 'price-desc', label: 'Price: High to Low' },
            { value: 'name-asc', label: 'Name: A to Z' },
          ]}
          value={filters.sortBy}
        />
      </div>
    </div>
  );
}
