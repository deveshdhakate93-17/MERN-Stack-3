import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiPlus, FiBox } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { getProducts, deleteProduct } from '../services/api';
import ProductCard from '../components/ProductCard';
import DeleteModal from '../components/DeleteModal';
import SkeletonGrid from '../components/SkeletonGrid';

const categories = [
  'All',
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

const sortOptions = [
  { value: '', label: 'Default (Newest)' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name: A-Z' },
  { value: 'name-desc', label: 'Name: Z-A' },
  { value: 'createdAt-asc', label: 'Oldest First' },
  { value: 'createdAt-desc', label: 'Newest First' },
];

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = { limit: 50 };

      if (search) params.search = search;
      if (category && category !== 'All') params.category = category;

      if (sort) {
        const [sortBy, order] = sort.split('-');
        params.sortBy = sortBy;
        params.order = order;
      }

      const res = await getProducts(params);
      setProducts(res.data);
    } catch (error) {
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  }, [search, category, sort]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProducts();
    }, 350);

    return () => clearTimeout(timer);
  }, [fetchProducts]);

  const handleDelete = async () => {
    if (!deleteTarget) return;

    try {
      await deleteProduct(deleteTarget._id);
      setProducts((prev) => prev.filter((p) => p._id !== deleteTarget._id));
      toast.success(`"${deleteTarget.name}" deleted successfully`);
    } catch (error) {
      toast.error(error.message || 'Failed to delete product');
    } finally {
      setDeleteTarget(null);
    }
  };

  return (
    <div className="page-container">
      {/* Page Header */}
      <motion.div
        className="page-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 className="page-title">Products</h1>
            <p className="page-subtitle">
              {loading ? 'Loading...' : `${products.length} products found`}
            </p>
          </div>
          <Link to="/add" className="btn btn-primary" id="add-product-btn">
            <FiPlus /> Add Product
          </Link>
        </div>
      </motion.div>

      {/* Filter Bar */}
      <div className="filter-bar">
        <div className="search-input-wrapper">
          <FiSearch className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            id="search-input"
          />
        </div>

        <select
          className="filter-select"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          id="sort-select"
        >
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Category Pills */}
      <div className="category-pills">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`category-pill ${category === cat ? 'active' : ''}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      {loading ? (
        <SkeletonGrid count={6} />
      ) : products.length > 0 ? (
        <AnimatePresence mode="popLayout">
          <div className="products-grid">
            {products.map((product, index) => (
              <ProductCard
                key={product._id}
                product={product}
                index={index}
                onDelete={setDeleteTarget}
              />
            ))}
          </div>
        </AnimatePresence>
      ) : (
        <motion.div
          className="empty-state"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="empty-icon">
            <FiBox />
          </div>
          <h3 className="empty-title">No products found</h3>
          <p className="empty-text">
            {search || category !== 'All'
              ? 'Try adjusting your search or filters'
              : 'Get started by adding your first product!'}
          </p>
          <Link to="/add" className="btn btn-primary">
            <FiPlus /> Add Product
          </Link>
        </motion.div>
      )}

      {/* Delete Modal */}
      <DeleteModal
        isOpen={!!deleteTarget}
        product={deleteTarget}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};

export default Products;
