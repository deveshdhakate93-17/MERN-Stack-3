import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const categories = [
  'Electronics',
  'Clothing',
  'Food',
  'Books',
  'Furniture',
  'Sports',
  'Beauty',
  'Automotive',
  'Toys',
  'Other',
];

const SIZE_OPTIONS = ['22', '24', '26', '28', '30', '32', '34', '36', '38', '40', '42', 'L', 'XL', 'XXL'];

const getTodayISO = () => new Date().toISOString().split('T')[0];

const toDateInputValue = (dateVal) => {
  if (!dateVal) return '';
  const d = new Date(dateVal);
  if (isNaN(d.getTime())) return '';
  return d.toISOString().split('T')[0];
};

const ProductForm = ({ initialData = {}, onSubmit, isEditing = false }) => {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: '',
    description: '',
    stock: '',
    labelName: '',
    dmSize: '',
    color: '',
    dateAdded: getTodayISO(),
    paymentDate: '',
    notes: '',
  });

  const [selectedSizes, setSelectedSizes] = useState([]);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      setFormData({
        name: initialData.name || '',
        price: initialData.price?.toString() || '',
        category: initialData.category || '',
        description: initialData.description || '',
        stock: initialData.stock?.toString() || '',
        labelName: initialData.labelName || '',
        dmSize: initialData.dmSize || '',
        color: initialData.color || '',
        dateAdded: toDateInputValue(initialData.dateAdded) || getTodayISO(),
        paymentDate: toDateInputValue(initialData.paymentDate),
        notes: initialData.notes || '',
      });
      setSelectedSizes(initialData.sizes || []);
    }
  }, [initialData]);

  const toggleSize = (size) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Product name is required';
    } else if (formData.name.length > 100) {
      newErrors.name = 'Name cannot exceed 100 characters';
    }

    if (!formData.price) {
      newErrors.price = 'Price is required';
    } else if (isNaN(formData.price) || Number(formData.price) < 0) {
      newErrors.price = 'Price must be a positive number';
    }

    if (!formData.category) {
      newErrors.category = 'Category is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (formData.description.length > 500) {
      newErrors.description = 'Description cannot exceed 500 characters';
    }

    if (!formData.stock && formData.stock !== '0') {
      newErrors.stock = 'Stock is required';
    } else if (isNaN(formData.stock) || Number(formData.stock) < 0) {
      newErrors.stock = 'Stock must be a non-negative number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await onSubmit({
        ...formData,
        price: Number(formData.price),
        stock: Number(formData.stock),
        sizes: selectedSizes,
        dateAdded: formData.dateAdded || undefined,
        paymentDate: formData.paymentDate || undefined,
      });
    } catch (err) {
      // Error handled by parent
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      className="form-card"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <form onSubmit={handleSubmit} id="product-form">
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label" htmlFor="name">Product Name</label>
            <input
              type="text"
              id="name"
              name="name"
              className={`form-input ${errors.name ? 'error' : ''}`}
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. iPhone 15 Pro"
            />
            {errors.name && <span className="form-error">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="labelName">Label / Brand Name</label>
            <input
              type="text"
              id="labelName"
              name="labelName"
              className="form-input"
              value={formData.labelName}
              onChange={handleChange}
              placeholder="e.g. Nike, Zara, Apple"
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="price">Price (₹)</label>
            <input
              type="number"
              id="price"
              name="price"
              className={`form-input ${errors.price ? 'error' : ''}`}
              value={formData.price}
              onChange={handleChange}
              placeholder="e.g. 129999"
              min="0"
              step="1"
            />
            {errors.price && <span className="form-error">{errors.price}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              className={`form-select ${errors.category ? 'error' : ''}`}
              value={formData.category}
              onChange={handleChange}
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {errors.category && <span className="form-error">{errors.category}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="stock">Stock Quantity</label>
            <input
              type="number"
              id="stock"
              name="stock"
              className={`form-input ${errors.stock ? 'error' : ''}`}
              value={formData.stock}
              onChange={handleChange}
              placeholder="e.g. 50"
              min="0"
            />
            {errors.stock && <span className="form-error">{errors.stock}</span>}
          </div>


          <div className="form-group">
            <label className="form-label" htmlFor="dmSize">DM Size</label>
            <input
              type="text"
              id="dmSize"
              name="dmSize"
              className="form-input"
              value={formData.dmSize}
              onChange={handleChange}
              placeholder="e.g. 32, M, 10.5"
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="color">Color</label>
            <div className="color-input-wrapper">
              <input
                type="color"
                id="colorPicker"
                className="color-picker-input"
                value={formData.color.startsWith('#') ? formData.color : '#8B5CF6'}
                onChange={(e) => setFormData((prev) => ({ ...prev, color: e.target.value }))}
              />
              <input
                type="text"
                id="color"
                name="color"
                className="form-input color-text-input"
                value={formData.color}
                onChange={handleChange}
                placeholder="e.g. Red, #FF0000"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="dateAdded">Date Added</label>
            <input
              type="date"
              id="dateAdded"
              name="dateAdded"
              className="form-input"
              value={formData.dateAdded}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="paymentDate">Payment Date</label>
            <input
              type="date"
              id="paymentDate"
              name="paymentDate"
              className="form-input"
              value={formData.paymentDate}
              onChange={handleChange}
            />
          </div>

          <div className="form-group full-width">
            <label className="form-label">Size</label>
            <div className="size-chips-container">
              {SIZE_OPTIONS.map((size) => (
                <button
                  type="button"
                  key={size}
                  onClick={() => toggleSize(size)}
                  className={`size-chip ${selectedSizes.includes(size) ? 'size-chip-active' : ''}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group full-width">
            <label className="form-label" htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              className={`form-textarea ${errors.description ? 'error' : ''}`}
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the product..."
              rows={4}
            />
            {errors.description && <span className="form-error">{errors.description}</span>}
          </div>

          <div className="form-group full-width">
            <label className="form-label" htmlFor="notes">Notes (optional)</label>
            <textarea
              id="notes"
              name="notes"
              className="form-textarea"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Add any extra details, ledger notes, or specifications..."
              rows={3}
            />
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="btn btn-primary btn-lg"
              disabled={isSubmitting}
              id="submit-product-btn"
            >
              {isSubmitting
                ? 'Saving...'
                : isEditing
                ? 'Update Product'
                : 'Add Product'}
            </button>
          </div>
        </div>
      </form>
    </motion.div>
  );
};

export default ProductForm;
