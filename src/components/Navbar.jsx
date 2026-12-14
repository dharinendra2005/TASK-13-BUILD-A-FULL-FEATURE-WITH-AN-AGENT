/**
 * Top navigation header displaying the project title, Task 13 identifier,
 * and transparent sample-data disclosure.
 */
function Navbar({ totalProducts, isSampleData }) {
  return (
    <header className="navbar">
      <div className="navbar-inner container">
        <div className="navbar-brand">
          <div className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          </div>
          <div>
            <p className="navbar-eyebrow">TASK 13 – BUILD A FULL FEATURE WITH AN AGENT</p>
            <h1 className="navbar-title">PRODUCT SEARCH AND FILTERING WEB APPLICATION</h1>
          </div>
        </div>

        <div className="navbar-meta">
          {isSampleData && (
            <span className="badge badge-sample" title="Using local static sample product data">
              Sample Data (Local)
            </span>
          )}
          <span className="badge badge-count" aria-label={`Total catalog items: ${totalProducts}`}>
            {totalProducts} Catalog Items
          </span>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
