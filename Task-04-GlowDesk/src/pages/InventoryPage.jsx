import { useMemo, useState } from 'react';
import { AlertTriangle, Boxes, CheckCircle2, Minus, Plus, Search, XCircle } from 'lucide-react';
import { useGlowDesk } from '../context/useGlowDesk';
import { CATEGORIES } from '../data/seedData';
import { FALLBACK_PRODUCT_IMAGE, formatDate, formatNumber } from '../utils/formatters';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';

export default function InventoryPage() {
  const { products, updateStock } = useGlowDesk();

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const [editingItem, setEditingItem] = useState(null);
  const [stockInput, setStockInput] = useState('');
  const [stockError, setStockError] = useState('');

  const summary = useMemo(() => {
    const totalUnits = products.reduce((sum, p) => sum + Number(p.stock || 0), 0);
    const inStock = products.filter((p) => p.status === 'In Stock').length;
    const lowStock = products.filter((p) => p.status === 'Low Stock').length;
    const outOfStock = products.filter((p) => p.status === 'Out of Stock').length;
    return { totalUnits, inStock, lowStock, outOfStock };
  }, [products]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((item) => {
      const matchesCat = categoryFilter === 'All' || item.category === categoryFilter;
      const matchesStatus = statusFilter === 'All' || item.status === statusFilter;
      const matchesSearch =
        !q || item.name.toLowerCase().includes(q) || item.sku.toLowerCase().includes(q);
      return matchesCat && matchesStatus && matchesSearch;
    });
  }, [categoryFilter, products, searchQuery, statusFilter]);

  const openStockModal = (item) => {
    setEditingItem(item);
    setStockInput(String(item.stock));
    setStockError('');
  };

  const handleStockSave = (e) => {
    e.preventDefault();
    const num = Number(stockInput);
    if (stockInput === '' || Number.isNaN(num) || num < 0 || !Number.isInteger(num)) {
      setStockError('Enter a valid non-negative whole number.');
      return;
    }
    updateStock(editingItem.id, num);
    setEditingItem(null);
  };

  return (
    <div className="gd-page-stack">
      <div className="gd-page-header">
        <div>
          <h2 className="gd-page-title">Inventory Management</h2>
          <p className="gd-page-subtitle">
            Monitor available stock levels, resolve low-stock warnings, and adjust warehouse counts.
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <section className="gd-summary-strip" aria-label="Inventory summary">
        <div className="gd-mini-stat">
          <div>
            <div className="gd-mini-stat-label">Total Stock Items</div>
            <div className="gd-mini-stat-value tabular-nums">{formatNumber(summary.totalUnits)}</div>
          </div>
          <div className="gd-kpi-icon" aria-hidden="true">
            <Boxes size={18} />
          </div>
        </div>

        <div className="gd-mini-stat">
          <div>
            <div className="gd-mini-stat-label">In Stock SKUs</div>
            <div className="gd-mini-stat-value tabular-nums">{summary.inStock}</div>
          </div>
          <div
            className="gd-kpi-icon"
            style={{ background: 'var(--status-success-bg)', color: 'var(--status-success-text)' }}
          >
            <CheckCircle2 size={18} />
          </div>
        </div>

        <div className="gd-mini-stat">
          <div>
            <div className="gd-mini-stat-label">Low Stock</div>
            <div className="gd-mini-stat-value tabular-nums">{summary.lowStock}</div>
          </div>
          <div
            className="gd-kpi-icon"
            style={{ background: 'var(--status-warning-bg)', color: 'var(--status-warning-text)' }}
          >
            <AlertTriangle size={18} />
          </div>
        </div>

        <div className="gd-mini-stat">
          <div>
            <div className="gd-mini-stat-label">Out of Stock</div>
            <div className="gd-mini-stat-value tabular-nums">{summary.outOfStock}</div>
          </div>
          <div
            className="gd-kpi-icon"
            style={{ background: 'var(--status-error-bg)', color: 'var(--status-error-text)' }}
          >
            <XCircle size={18} />
          </div>
        </div>
      </section>

      {/* Inventory Table Card */}
      <section className="gd-card">
        <div className="gd-toolbar">
          <div className="gd-filter-pills" role="group" aria-label="Category filter">
            {['All', ...CATEGORIES].map((cat) => (
              <button
                key={cat}
                type="button"
                className={`gd-pill-btn ${categoryFilter === cat ? 'active' : ''}`}
                onClick={() => setCategoryFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="gd-toolbar-controls">
            <div className="gd-search-field">
              <Search size={16} className="gd-search-icon" aria-hidden="true" />
              <input
                type="search"
                className="gd-input"
                placeholder="Search SKU or product..."
                aria-label="Search inventory"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <select
              className="gd-select"
              style={{ width: 'auto', minWidth: 155 }}
              aria-label="Filter by stock status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">All Stock Status</option>
              <option value="In Stock">In Stock</option>
              <option value="Low Stock">Low Stock</option>
              <option value="Out of Stock">Out of Stock</option>
            </select>
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="gd-empty-state">
            <div className="gd-empty-icon">
              <Boxes size={22} />
            </div>
            <h3 style={{ fontSize: '1rem', marginBottom: 4 }}>No inventory records match</h3>
            <p style={{ fontSize: '0.85rem' }}>Clear filters to view all tracked beauty SKUs.</p>
          </div>
        ) : (
          <div
            className="gd-table-wrap"
            tabIndex={0}
            role="region"
            aria-label="Inventory management table"
          >
            <table className="gd-table gd-table-wide">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>SKU</th>
                  <th>Category</th>
                  <th>Available Stock</th>
                  <th>Stock Status</th>
                  <th>Last Updated</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredItems.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <div className="gd-product-cell">
                        <img
                          src={item.image || FALLBACK_PRODUCT_IMAGE}
                          alt={item.name}
                          className="gd-thumb"
                          onError={(e) => {
                            e.currentTarget.src = FALLBACK_PRODUCT_IMAGE;
                          }}
                        />
                        <div style={{ minWidth: 0 }}>
                          <div className="gd-cell-title">{item.name}</div>
                          {item.status === 'Low Stock' && (
                            <div
                              className="gd-cell-sub"
                              style={{ color: 'var(--status-warning-text)', fontWeight: 600 }}
                            >
                              Below {item.lowStockThreshold}-unit threshold
                            </div>
                          )}
                          {item.status === 'Out of Stock' && (
                            <div
                              className="gd-cell-sub"
                              style={{ color: 'var(--status-error-text)', fontWeight: 600 }}
                            >
                              Replenishment required immediately
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="gd-sku-code">{item.sku}</td>
                    <td className="gd-col-nowrap">
                      <span className="gd-badge gd-badge-neutral">{item.category}</span>
                    </td>
                    <td className="gd-col-nowrap">
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                        <button
                          type="button"
                          className="gd-icon-btn"
                          style={{ width: 28, height: 28 }}
                          aria-label={`Decrease stock for ${item.name}`}
                          disabled={item.stock <= 0}
                          onClick={() => updateStock(item.id, item.stock - 1)}
                        >
                          <Minus size={13} />
                        </button>
                        <span
                          className="tabular-nums"
                          style={{ minWidth: 42, textAlign: 'center', fontWeight: 700 }}
                        >
                          {formatNumber(item.stock)}
                        </span>
                        <button
                          type="button"
                          className="gd-icon-btn"
                          style={{ width: 28, height: 28 }}
                          aria-label={`Increase stock for ${item.name}`}
                          onClick={() => updateStock(item.id, item.stock + 1)}
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                    </td>
                    <td className="gd-col-nowrap">
                      <StatusBadge status={item.status} />
                    </td>
                    <td className="gd-col-nowrap" style={{ color: 'var(--text-secondary)' }}>
                      {formatDate(item.updatedAt)}
                    </td>
                    <td className="gd-col-actions">
                      <button
                        type="button"
                        className="gd-btn gd-btn-secondary gd-btn-sm"
                        onClick={() => openStockModal(item)}
                      >
                        Update Stock
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Update Stock Modal */}
      <Modal
        isOpen={Boolean(editingItem)}
        onClose={() => setEditingItem(null)}
        title="Update Stock Quantity"
        subtitle={editingItem ? `${editingItem.name} (${editingItem.sku})` : ''}
        size="sm"
        footer={
          <>
            <button
              type="button"
              className="gd-btn gd-btn-secondary"
              onClick={() => setEditingItem(null)}
            >
              Cancel
            </button>
            <button type="submit" form="update-stock-form" className="gd-btn gd-btn-primary">
              Save Stock
            </button>
          </>
        }
      >
        <form id="update-stock-form" onSubmit={handleStockSave} noValidate>
          <div className="gd-field">
            <label htmlFor="stock-qty-input" className="gd-label">
              Available Warehouse Quantity
            </label>
            <input
              id="stock-qty-input"
              type="number"
              min="0"
              step="1"
              className="gd-input"
              value={stockInput}
              onChange={(e) => {
                setStockInput(e.target.value);
                if (stockError) setStockError('');
              }}
              aria-invalid={Boolean(stockError)}
              autoFocus
            />
            {stockError && <span className="gd-error-msg">{stockError}</span>}
            <span className="gd-hint">
              Items with {editingItem?.lowStockThreshold ?? 15} or fewer units are flagged as Low
              Stock.
            </span>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.9rem', flexWrap: 'wrap' }}>
            {[0, 10, 25, 50, 100].map((preset) => (
              <button
                key={preset}
                type="button"
                className="gd-pill-btn"
                style={{ minHeight: 30, padding: '0.2rem 0.65rem', fontSize: '0.76rem' }}
                onClick={() => {
                  setStockInput(String(preset));
                  setStockError('');
                }}
              >
                Set {preset}
              </button>
            ))}
          </div>
        </form>
      </Modal>
    </div>
  );
}
