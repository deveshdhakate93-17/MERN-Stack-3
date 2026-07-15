import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { FiEdit2, FiTrash2, FiArrowLeft, FiUser, FiCpu, FiShoppingBag, FiCoffee, FiBook, FiHome, FiActivity, FiHeart, FiTruck, FiGift, FiGrid, FiPlus } from 'react-icons/fi';
import { getProductById, deleteProduct } from '../services/api';
import DeleteModal from '../components/DeleteModal';
import SkeletonGrid from '../components/SkeletonGrid';

const categoryIcons = {
  Electronics: FiCpu,
  Clothing: FiShoppingBag,
  Food: FiCoffee,
  Books: FiBook,
  Furniture: FiHome,
  Sports: FiActivity,
  Beauty: FiHeart,
  Automotive: FiTruck,
  Toys: FiGift,
  Other: FiGrid,
};

const formatPrice = (price) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};


const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await getProductById(id);
        setProduct(res.product);
      } catch (error) {
        toast.error('Product not found');
        navigate('/products');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, navigate]);

  const handleDelete = async () => {
    try {
      await deleteProduct(id);
      toast.success(`"${product.name}" deleted successfully`);
      navigate('/products');
    } catch (error) {
      toast.error(error.message || 'Failed to delete product');
    } finally {
      setShowDeleteModal(false);
    }
  };

  if (loading) {
    return (
      <div className="page-container">
        <SkeletonGrid count={1} />
      </div>
    );
  }

  if (!product) return null;

  const IconComponent = categoryIcons[product.category] || FiGrid;

  return (
    <div className="page-container">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        style={{ marginBottom: '1.5rem' }}
      >
        <Link to="/products" className="btn btn-secondary btn-sm" id="back-to-products">
          <FiArrowLeft /> Back to Products
        </Link>
      </motion.div>

      <motion.div
        className="product-detail-card"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="detail-header">
          <div>
            <div style={{ marginBottom: '0.75rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <span className={`category-badge category-${product.category}`}>
                {product.category}
              </span>
              {product.person && (
                <Link to={`/person/${product.person._id}`} className="person-badge-link">
                  <FiUser />
                  {product.person.name}
                </Link>
              )}
            </div>
            <h1 className="detail-title">{product.name}</h1>
          </div>
          <div className={`detail-category-icon icon-${product.category}`}>
            <IconComponent />
          </div>
        </div>

        <p className="detail-price">{formatPrice(product.price)}</p>

        <p className="detail-description">{product.description}</p>

        <div className="detail-meta-grid">
          <div className="detail-meta-item">
            <p className="detail-meta-label">Stock</p>
            <p className="detail-meta-value" style={{ color: product.stock > 0 ? 'var(--emerald)' : 'var(--rose)' }}>
              {product.stock > 0 ? `${product.stock} units` : 'Out of Stock'}
            </p>
          </div>
          <div className="detail-meta-item">
            <p className="detail-meta-label">Total Amount</p>
            <p className="detail-meta-value" style={{ fontSize: '1.1rem' }}>
              {formatPrice(product.totalAmount || product.price * product.stock)}
            </p>
          </div>

          <div className="detail-meta-item">
            <p className="detail-meta-label">Date Added</p>
            <p className="detail-meta-value" style={{ fontSize: '1rem' }}>
              {new Date(product.dateAdded || product.createdAt).toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              })}
            </p>
          </div>
          {product.labelName && (
            <div className="detail-meta-item">
              <p className="detail-meta-label">Label / Brand</p>
              <p className="detail-meta-value" style={{ fontSize: '1rem' }}>{product.labelName}</p>
            </div>
          )}
          {product.dmSize && (
            <div className="detail-meta-item">
              <p className="detail-meta-label">DM Size</p>
              <p className="detail-meta-value" style={{ fontSize: '1rem' }}>{product.dmSize}</p>
            </div>
          )}
          {product.color && (
            <div className="detail-meta-item">
              <p className="detail-meta-label">Color</p>
              <p className="detail-meta-value" style={{ fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span
                  className="detail-color-swatch"
                  style={{ backgroundColor: product.color.startsWith('#') ? product.color : undefined }}
                />
                {product.color}
              </p>
            </div>
          )}
          {product.paymentDate && (
            <div className="detail-meta-item">
              <p className="detail-meta-label">Payment Date</p>
              <p className="detail-meta-value" style={{ fontSize: '1rem' }}>
                {new Date(product.paymentDate).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })}
              </p>
            </div>
          )}
        </div>

        {product.sizes && product.sizes.length > 0 && (
          <div className="detail-sizes-section">
            <p className="detail-meta-label" style={{ marginBottom: '0.75rem' }}>Available Sizes</p>
            <div className="detail-sizes-chips">
              {product.sizes.map((size) => (
                <span key={size} className="detail-size-chip">{size}</span>
              ))}
            </div>
          </div>
        )}

        <div className="detail-actions">
          {product.person && (
            <button
              onClick={() => navigate(`/add?personId=${product.person._id}`)}
              className="btn btn-primary"
              id="detail-add-entry-btn"
            >
              <FiPlus /> Add Entry
            </button>
          )}
          <button
            className="btn btn-danger"
            onClick={() => setShowDeleteModal(true)}
            id="detail-delete-btn"
          >
            <FiTrash2 /> Delete Product
          </button>
        </div>
      </motion.div>

      <DeleteModal
        isOpen={showDeleteModal}
        product={product}
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteModal(false)}
      />
    </div>
  );
};

export default ProductDetails;
