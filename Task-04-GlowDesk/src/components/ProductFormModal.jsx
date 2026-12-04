import { useState } from 'react';
import Modal from './Modal';
import { CATEGORIES, PRESET_PRODUCT_IMAGES } from '../data/seedData';
import { FALLBACK_PRODUCT_IMAGE } from '../utils/formatters';

function getInitialFormState(initialProduct) {
  if (!initialProduct) {
    return {
      name: '',
      category: 'Skincare',
      price: '',
      stock: '',
      description: '',
      image: '/images/product-serum.jpg',
    };
  }
  return {
    name: initialProduct.name || '',
    category: initialProduct.category || 'Skincare',
    price: String(initialProduct.price ?? ''),
    stock: String(initialProduct.stock ?? ''),
    description: initialProduct.description || '',
    image: initialProduct.image || '/images/product-serum.jpg',
  };
}

function ProductFormBody({ initialProduct, onClose, onSubmit }) {
  const [form, setForm] = useState(() => getInitialFormState(initialProduct));
  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 3) {
      nextErrors.name = 'Enter a product name (at least 3 characters).';
    }
    if (!CATEGORIES.includes(form.category)) {
      nextErrors.category = 'Select a valid product category.';
    }
    const priceNum = Number(form.price);
    if (!form.price || Number.isNaN(priceNum) || priceNum <= 0) {
      nextErrors.price = 'Enter a valid price greater than ₹0.';
    }
    const stockNum = Number(form.stock);
    if (
      form.stock === '' ||
      Number.isNaN(stockNum) ||
      stockNum < 0 ||
      !Number.isInteger(stockNum)
    ) {
      nextErrors.stock = 'Enter a valid whole-number stock quantity (0 or more).';
    }
    if (!form.description.trim() || form.description.trim().length < 10) {
      nextErrors.description = 'Provide a short product description (at least 10 characters).';
    }
    const imgTrimmed = form.image.trim();
    if (
      !imgTrimmed ||
      (!imgTrimmed.startsWith('/') &&
        !imgTrimmed.startsWith('http://') &&
        !imgTrimmed.startsWith('https://'))
    ) {
      nextErrors.image = 'Provide a valid image URL (https://...) or local /images/... path.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      name: form.name.trim(),
      category: form.category,
      price: Math.round(Number(form.price)),
      stock: Number(form.stock),
      description: form.description.trim(),
      image: form.image.trim(),
    });
    onClose();
  };

  return (
    <form id="product-form" onSubmit={handleFormSubmit} noValidate>
      <div className="gd-form-grid">
        <div className="gd-field gd-field-full">
          <label htmlFor="prod-name" className="gd-label">
            Product Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="prod-name"
            type="text"
            className="gd-input"
            placeholder="e.g., Velvet Rosewater Hydrating Essence"
            value={form.name}
            onChange={(e) => handleChange('name', e.target.value)}
            aria-invalid={Boolean(errors.name)}
            autoFocus
          />
          {errors.name && <span className="gd-error-msg">{errors.name}</span>}
        </div>

        <div className="gd-field">
          <label htmlFor="prod-category" className="gd-label">
            Category <span aria-hidden="true">*</span>
          </label>
          <select
            id="prod-category"
            className="gd-select"
            value={form.category}
            onChange={(e) => handleChange('category', e.target.value)}
            aria-invalid={Boolean(errors.category)}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {errors.category && <span className="gd-error-msg">{errors.category}</span>}
        </div>

        <div className="gd-field">
          <label htmlFor="prod-price" className="gd-label">
            Price (INR ₹) <span aria-hidden="true">*</span>
          </label>
          <input
            id="prod-price"
            type="number"
            min="1"
            step="1"
            className="gd-input"
            placeholder="1650"
            value={form.price}
            onChange={(e) => handleChange('price', e.target.value)}
            aria-invalid={Boolean(errors.price)}
          />
          {errors.price && <span className="gd-error-msg">{errors.price}</span>}
        </div>

        <div className="gd-field">
          <label htmlFor="prod-stock" className="gd-label">
            Stock Quantity <span aria-hidden="true">*</span>
          </label>
          <input
            id="prod-stock"
            type="number"
            min="0"
            step="1"
            className="gd-input"
            placeholder="40"
            value={form.stock}
            onChange={(e) => handleChange('stock', e.target.value)}
            aria-invalid={Boolean(errors.stock)}
          />
          {errors.stock && <span className="gd-error-msg">{errors.stock}</span>}
        </div>

        <div className="gd-field">
          <label htmlFor="prod-image" className="gd-label">
            Product Image URL <span aria-hidden="true">*</span>
          </label>
          <input
            id="prod-image"
            type="url"
            className="gd-input"
            placeholder="/images/product-serum.jpg"
            value={form.image}
            onChange={(e) => handleChange('image', e.target.value)}
            aria-invalid={Boolean(errors.image)}
          />
          {errors.image && <span className="gd-error-msg">{errors.image}</span>}
        </div>

        <div className="gd-field gd-field-full">
          <span className="gd-hint">Quick studio photo presets:</span>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: 2 }}>
            {PRESET_PRODUCT_IMAGES.map((preset) => {
              const selected = form.image === preset.url;
              return (
                <button
                  key={preset.url}
                  type="button"
                  onClick={() => handleChange('image', preset.url)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    padding: '0.25rem 0.55rem',
                    borderRadius: 'var(--radius-pill)',
                    border: selected
                      ? '1px solid var(--bg-sidebar)'
                      : '1px solid var(--border-color)',
                    background: selected ? 'var(--accent-blush-soft)' : 'var(--bg-surface)',
                    fontSize: '0.72rem',
                    fontWeight: selected ? 600 : 500,
                  }}
                >
                  <img
                    src={preset.url}
                    alt=""
                    style={{ width: 18, height: 18, borderRadius: '50%', objectFit: 'cover' }}
                  />
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="gd-field gd-field-full">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <img
              src={form.image || FALLBACK_PRODUCT_IMAGE}
              alt="Preview"
              onError={(e) => {
                e.currentTarget.src = FALLBACK_PRODUCT_IMAGE;
              }}
              className="gd-thumb gd-thumb-lg"
            />
            <div style={{ flex: 1 }}>
              <label htmlFor="prod-desc" className="gd-label">
                Description <span aria-hidden="true">*</span>
              </label>
              <textarea
                id="prod-desc"
                className="gd-textarea"
                style={{ marginTop: '0.35rem' }}
                placeholder="Key actives, finish, scent notes, and ritual benefits..."
                value={form.description}
                onChange={(e) => handleChange('description', e.target.value)}
                aria-invalid={Boolean(errors.description)}
              />
              {errors.description && <span className="gd-error-msg">{errors.description}</span>}
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}

export default function ProductFormModal({ isOpen, onClose, initialProduct = null, onSubmit }) {
  const isEditing = Boolean(initialProduct);
  const formKey = `${isOpen ? 'open' : 'closed'}-${initialProduct?.id || 'new'}`;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Edit Product' : 'Add New Product'}
      subtitle={
        isEditing
          ? `Updating catalog entry ${initialProduct?.sku || ''}`
          : 'Create a new beauty SKU in your GlowDesk catalog.'
      }
      footer={
        <>
          <button type="button" className="gd-btn gd-btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" form="product-form" className="gd-btn gd-btn-primary">
            {isEditing ? 'Save Changes' : 'Add Product'}
          </button>
        </>
      }
    >
      {isOpen && (
        <ProductFormBody
          key={formKey}
          initialProduct={initialProduct}
          onClose={onClose}
          onSubmit={onSubmit}
        />
      )}
    </Modal>
  );
}
