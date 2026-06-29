const SkeletonGrid = ({ count = 6 }) => {
  return (
    <div className="products-grid">
      {Array.from({ length: count }).map((_, index) => (
        <div className="skeleton-card" key={index}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <div className="skeleton-line skeleton-icon" />
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <div className="skeleton-line" style={{ width: 36, height: 36, borderRadius: 8 }} />
              <div className="skeleton-line" style={{ width: 36, height: 36, borderRadius: 8 }} />
            </div>
          </div>
          <div className="skeleton-line skeleton-title" />
          <div className="skeleton-line skeleton-text" />
          <div className="skeleton-line skeleton-text-short" />
          <div className="skeleton-footer">
            <div className="skeleton-line skeleton-price" />
            <div className="skeleton-line skeleton-badge" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default SkeletonGrid;
