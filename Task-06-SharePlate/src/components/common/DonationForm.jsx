import { useRef, useState } from 'react';
import { FOOD_CATEGORIES } from '../../data/initialPlatformData';
import { toInputDateTime, validateDonationForm } from '../../utils/dateTime';
import './DonationForm.css';

function buildInitialValues(initialDonation) {
  if (initialDonation) {
    return {
      foodName: initialDonation.foodName || '',
      category: initialDonation.category || FOOD_CATEGORIES[0],
      quantity: initialDonation.quantity || '',
      preparationTime: initialDonation.preparationTime || toInputDateTime(),
      expiryTime:
        initialDonation.expiryTime ||
        toInputDateTime(new Date(Date.now() + 4 * 60 * 60 * 1000)),
      pickupAddress: initialDonation.pickupAddress || '',
      description: initialDonation.description || '',
    };
  }
  return {
    foodName: '',
    category: FOOD_CATEGORIES[0],
    quantity: '',
    preparationTime: toInputDateTime(),
    expiryTime: toInputDateTime(new Date(Date.now() + 5 * 60 * 60 * 1000)),
    pickupAddress: '',
    description: '',
  };
}

export function DonationForm({
  initialDonation = null,
  donorName,
  onSubmit,
  onCancel,
}) {
  const [values, setValues] = useState(() => buildInitialValues(initialDonation));
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const fieldRefs = useRef({});

  const handleChange = (field) => (event) => {
    const nextValue = event.target.value;
    setValues((prev) => {
      const next = { ...prev, [field]: nextValue };
      if (errors[field]) {
        const nextErrors = validateDonationForm(next);
        setErrors((curr) => ({ ...curr, [field]: nextErrors[field] }));
      }
      return next;
    });
  };

  const handleBlur = (field) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validateDonationForm(values);
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateDonationForm(values);
    setErrors(validationErrors);
    setTouched({
      foodName: true,
      category: true,
      quantity: true,
      preparationTime: true,
      expiryTime: true,
      pickupAddress: true,
      description: true,
    });

    const firstInvalidField = Object.keys(validationErrors)[0];
    if (firstInvalidField) {
      fieldRefs.current[firstInvalidField]?.focus();
      return;
    }

    onSubmit(values);
    if (!initialDonation) {
      setValues(buildInitialValues(null));
      setErrors({});
      setTouched({});
    }
  };

  const isEditing = Boolean(initialDonation);

  return (
    <form
      className="donation-form"
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="donation-form-heading"
    >
      <div className="donation-form__header">
        <div>
          <h2 id="donation-form-heading" className="surface-panel__title">
            {isEditing ? `Edit "${initialDonation.foodName}"` : 'Create a Food Donation'}
          </h2>
          <p className="surface-panel__subtitle">
            Listing as <strong>{donorName}</strong>. Provide accurate timing and handling notes for
            NGO verification.
          </p>
        </div>
        {isEditing && onCancel ? (
          <button type="button" className="btn btn--secondary btn--sm" onClick={onCancel}>
            Cancel Editing
          </button>
        ) : null}
      </div>

      <div className="donation-form__grid">
        <div className="field donation-form__full">
          <label htmlFor="foodName" className="field__label">
            Food Name <span className="field__required" aria-hidden="true">*</span>
          </label>
          <input
            ref={(el) => {
              fieldRefs.current.foodName = el;
            }}
            id="foodName"
            name="foodName"
            type="text"
            className="field__control"
            value={values.foodName}
            onChange={handleChange('foodName')}
            onBlur={handleBlur('foodName')}
            placeholder="e.g., Vegetable Pulao & Dal Tadka Trays"
            required
            aria-invalid={Boolean(touched.foodName && errors.foodName)}
            aria-describedby={touched.foodName && errors.foodName ? 'foodName-error' : undefined}
          />
          {touched.foodName && errors.foodName ? (
            <span id="foodName-error" className="field__error">
              {errors.foodName}
            </span>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="category" className="field__label">
            Food Category <span className="field__required" aria-hidden="true">*</span>
          </label>
          <select
            ref={(el) => {
              fieldRefs.current.category = el;
            }}
            id="category"
            name="category"
            className="field__control"
            value={values.category}
            onChange={handleChange('category')}
            onBlur={handleBlur('category')}
            required
            aria-invalid={Boolean(touched.category && errors.category)}
          >
            {FOOD_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {touched.category && errors.category ? (
            <span className="field__error">{errors.category}</span>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="quantity" className="field__label">
            Quantity <span className="field__required" aria-hidden="true">*</span>
          </label>
          <input
            ref={(el) => {
              fieldRefs.current.quantity = el;
            }}
            id="quantity"
            name="quantity"
            type="text"
            className="field__control"
            value={values.quantity}
            onChange={handleChange('quantity')}
            onBlur={handleBlur('quantity')}
            placeholder="e.g., 35 meal boxes or 15 kg"
            required
            aria-invalid={Boolean(touched.quantity && errors.quantity)}
            aria-describedby={touched.quantity && errors.quantity ? 'quantity-error' : undefined}
          />
          {touched.quantity && errors.quantity ? (
            <span id="quantity-error" className="field__error">
              {errors.quantity}
            </span>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="preparationTime" className="field__label">
            Preparation Time <span className="field__required" aria-hidden="true">*</span>
          </label>
          <input
            ref={(el) => {
              fieldRefs.current.preparationTime = el;
            }}
            id="preparationTime"
            name="preparationTime"
            type="datetime-local"
            className="field__control"
            value={values.preparationTime}
            onChange={handleChange('preparationTime')}
            onBlur={handleBlur('preparationTime')}
            required
            aria-invalid={Boolean(touched.preparationTime && errors.preparationTime)}
            aria-describedby={
              touched.preparationTime && errors.preparationTime ? 'prepTime-error' : undefined
            }
          />
          {touched.preparationTime && errors.preparationTime ? (
            <span id="prepTime-error" className="field__error">
              {errors.preparationTime}
            </span>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="expiryTime" className="field__label">
            Pickup Expiry Time <span className="field__required" aria-hidden="true">*</span>
          </label>
          <input
            ref={(el) => {
              fieldRefs.current.expiryTime = el;
            }}
            id="expiryTime"
            name="expiryTime"
            type="datetime-local"
            className="field__control"
            value={values.expiryTime}
            onChange={handleChange('expiryTime')}
            onBlur={handleBlur('expiryTime')}
            required
            aria-invalid={Boolean(touched.expiryTime && errors.expiryTime)}
            aria-describedby={
              touched.expiryTime && errors.expiryTime ? 'expiryTime-error' : undefined
            }
          />
          {touched.expiryTime && errors.expiryTime ? (
            <span id="expiryTime-error" className="field__error">
              {errors.expiryTime}
            </span>
          ) : null}
        </div>

        <div className="field donation-form__full">
          <label htmlFor="pickupAddress" className="field__label">
            Pickup Address <span className="field__required" aria-hidden="true">*</span>
          </label>
          <input
            ref={(el) => {
              fieldRefs.current.pickupAddress = el;
            }}
            id="pickupAddress"
            name="pickupAddress"
            type="text"
            autoComplete="street-address"
            className="field__control"
            value={values.pickupAddress}
            onChange={handleChange('pickupAddress')}
            onBlur={handleBlur('pickupAddress')}
            placeholder="Street address, neighborhood (e.g., 108 100 Feet Road, Indiranagar, Bengaluru)"
            required
            aria-invalid={Boolean(touched.pickupAddress && errors.pickupAddress)}
            aria-describedby={
              touched.pickupAddress && errors.pickupAddress ? 'pickupAddress-error' : 'pickupAddress-hint'
            }
          />
          <span id="pickupAddress-hint" className="field__hint">
            Include locality or neighborhood so NGOs and volunteers can filter nearby pickups.
          </span>
          {touched.pickupAddress && errors.pickupAddress ? (
            <span id="pickupAddress-error" className="field__error">
              {errors.pickupAddress}
            </span>
          ) : null}
        </div>

        <div className="field donation-form__full">
          <label htmlFor="description" className="field__label">
            Food Description &amp; Handling Notes{' '}
            <span className="field__required" aria-hidden="true">*</span>
          </label>
          <textarea
            ref={(el) => {
              fieldRefs.current.description = el;
            }}
            id="description"
            name="description"
            className="field__control field__textarea"
            value={values.description}
            onChange={handleChange('description')}
            onBlur={handleBlur('description')}
            placeholder="Describe dietary classification, allergens, packaging format, and storage temperature."
            required
            aria-invalid={Boolean(touched.description && errors.description)}
            aria-describedby={
              touched.description && errors.description ? 'description-error' : undefined
            }
          />
          {touched.description && errors.description ? (
            <span id="description-error" className="field__error">
              {errors.description}
            </span>
          ) : null}
        </div>
      </div>

      <div className="donation-form__actions">
        {isEditing && onCancel ? (
          <button type="button" className="btn btn--secondary" onClick={onCancel}>
            Discard Changes
          </button>
        ) : null}
        <button type="submit" className="btn btn--primary">
          {isEditing ? 'Save Donation Updates' : 'Publish Food Donation'}
        </button>
      </div>
    </form>
  );
}
