export default function Loading() {
  return (
    <div className="page-shell listing-section" aria-label="Loading page">
      <div className="skeleton" style={{ height: 44, width: "45%", marginBottom: 20 }} />
      <div className="tuition-grid browse-grid">
        <div className="skeleton" /><div className="skeleton" /><div className="skeleton" />
      </div>
    </div>
  );
}
