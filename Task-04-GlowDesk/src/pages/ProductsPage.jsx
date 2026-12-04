import { useMemo, useState } from 'react';
import { Edit3, Package, Plus, Search, Trash2 } from 'lucide-react';
import { useGlowDesk } from '../context/useGlowDesk';
import { CATEGORIES } from '../data/seedData';
import { FALLBACK_PRODUCT_IMAGE, formatINR, formatNumber } from '../utils/formatters';
import StatusBadge from '../components/StatusBadge';
import ProductFormModal from '../components/ProductFormModal';
import Modal from '../components/Modal';

export default function ProductsPage() {
  const { products, addProduct, updateProduct, deleteProduct } = useGlowDesk();

  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deletingProduct, setDeletingProduct] = useState(null);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const matchesCat = categoryFilter === 'All' || p.category === categoryFilter;
      const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchesCat && matchesStatus && matchesSearch;
    });
  }, [categoryFilter, products, searchQuery, statusFilter]);

  const summary = useMemo(() => {
    const total = products.length;
    const inStock = products.filter((p) => p.status === 'In Stock').length;
    const lowStock = products.filter((p) => p.status === 'Low Stock').length;
    const outOfStock = products.filter((p) => p.status === 'Out of Stock').length;
    return { total, inStock, lowStock, outOfStock };
  }, [products]);

  const openAddModal = () => {
    setEditingProduct(null);
    setFormModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    setFormModalOpen(true);
  };

  const handleSaveProduct = (payload) => {
    if (editingProduct) {
      updateProduct(editingProduct.id, payload);
    } else {
      addProduct(payload);
    }
  };

  const handleConfirmDelete = () => {
    if (deletingProduct) {
      deleteProduct(deletingProduct.id);
      setDeletingProduct(null);
    }
  };

  return (
    <div className="gd-page-stack">
      {/* Page Header */}
      <div className="gd-page-header">
        <div>
          <h2 className="gd-page-title">Products Catalog</h2>
          <p className="gd-page-subtitle">
            Manage skincare, makeup, haircare, and fragrance formulations across GlowDesk.
          </p>
        </div>
        <button type="button" className="gd-btn gd-btn-primary" onClick={openAddModal}>
          <Plus size={16} />
          Add Product
        </button>
      </div>

      {/* Total Products Summary Strip */}
      <section className="gd-summary-strip" aria-label="Catalog summary">
        <div className="gd-mini-stat">
          <div>
            <div className="gd-mini-stat-label">Total Products</div>
            <div className="gd-mini-stat-value tabular-nums">{summary.total}</div>
          </div>
          <span className="gd-badge gd-badge-info">4 Lines</span>
        </div>
        <div className="gd-mini-stat">
          <div>
            <div className="gd-mini-stat-label">In Stock SKUs</div>
            <div className="gd-mini-stat-value tabular-nums">{summary.inStock}</div>
          </div>
          <StatusBadge status="In Stock" />
        </div>
        <div className="gd-mini-stat">
          <div>
            <div className="gd-mini-stat-label">Low Stock</div>
            <div className="gd-mini-stat-value tabular-nums">{summary.lowStock}</div>
          </div>
          <StatusBadge status="Low Stock" />
        </div>
        <div className="gd-mini-stat">
          <div>
            <div className="gd-mini-stat-label">Out of Stock</div>
            <div className="gd-mini-stat-value tabular-nums">{summary.outOfStock}</div>
          </div>
          <StatusBadge status="Out of Stock" />
        </div>
      </section>

      {/* Catalog Card */}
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
                placeholder="Search name or SKU..."
                aria-label="Search products"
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

        {filteredProducts.length === 0 ? (
          <div className="gd-empty-state">
            <div className="gd-empty-icon">
              <Package size={22} />
            </div>
            <h3 style={{ fontSize: '1rem', marginBottom: 4 }}>No matching products found</h3>
            <p style={{ fontSize: '0.85rem', marginBottom: '1rem' }}>
              Try adjusting your category filter, stock status, or search term.
            </p>
            <button
              type="button"
              className="gd-btn gd-btn-secondary gd-btn-sm"
              onClick={() => {
                setCategoryFilter('All');
                setStatusFilter('All');
                setSearchQuery('');
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div
            className="gd-table-wrap"
            tabIndex={0}
            role="region"
            aria-label="Products catalog table"
          >
            <table className="gd-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((product) => (
                  <tr key={product.id}>
                    <td>
                      <div className="gd-product-cell">
                        <img
                          src={product.image || FALLBACK_PRODUCT_IMAGE}
                          alt={product.name}
                          className="gd-thumb"
                          onError={(e) => {
                            e.currentTarget.src = FALLBACK_PRODUCT_IMAGE;
                          }}
                        />
                        <div style={{ minWidth: 0 }}>
                          <div className="gd-cell-title">{product.name}</div>
                          <div className="gd-cell-sub gd-sku-code">{product.sku}</div>
                        </div>
                      </div>
                    </td>
                    <td className="gd-col-nowrap">
                      <span className="gd-badge gd-badge-neutral">{product.category}</span>
                    </td>
                    <td className="tabular-nums gd-col-nowrap" style={{ fontWeight: 600 }}>
                      {formatINR(product.price)}
                    </td>
                    <td className="tabular-nums gd-col-nowrap">{formatNumber(product.stock)} units</td>
                    <td className="gd-col-nowrap">
                      <StatusBadge status={product.status} />
                    </td>
                    <td className="gd-col-actions">
                      <div style={{ display: 'inline-flex', justifyContent: 'flex-end', gap: '0.45rem' }}>
                        <button
                          type="button"
                          className="gd-icon-btn"
                          title={`Edit ${product.name}`}
                          aria-label={`Edit ${product.name}`}
                          onClick={() => openEditModal(product)}
                        >
                          <Edit3 size={15} />
                        </button>
                        <button
                          type="button"
                          className="gd-icon-btn danger"
                          title={`Delete ${product.name}`}
                          aria-label={`Delete ${product.name}`}
                          onClick={() => setDeletingProduct(product)}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Add / Edit Modal */}
      <ProductFormModal
        isOpen={formModalOpen}
        onClose={() => setFormModalOpen(false)}
        initialProduct={editingProduct}
        onSubmit={handleSaveProduct}
      />

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={Boolean(deletingProduct)}
        onClose={() => setDeletingProduct(null)}
        title="Delete Product"
        size="sm"
        footer={
          <>
            <button
              type="button"
              className="gd-btn gd-btn-secondary"
              onClick={() => setDeletingProduct(null)}
              autoFocus
            >
              Cancel
            </button>
            <button type="button" className="gd-btn gd-btn-danger" onClick={handleConfirmDelete}>
              Delete Product
            </button>
          </>
        }
      >
        <p style={{ fontSize: '0.9rem', color: 'var(--text-main)' }}>
          Are you sure you want to remove{' '}
          <strong>{deletingProduct?.name}</strong> ({deletingProduct?.sku}) from your GlowDesk
          catalog? This action cannot be undone and removes the SKU from your store catalog.
        </p>
      </Modal>
    </div>
  );
}
