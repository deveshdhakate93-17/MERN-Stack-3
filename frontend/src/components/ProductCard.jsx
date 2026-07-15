import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiEdit2, FiTrash2, FiEye, FiCpu, FiShoppingBag, FiCoffee, FiBook, FiHome, FiActivity, FiHeart, FiTruck, FiGift, FiGrid } from 'react-icons/fi';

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


const ProductCard = ({ product, index = 0, onDelete }) => {
  const IconComponent = categoryIcons[product.category] || FiGrid;

  return (
    <motion.div
      className="product-card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      whileHover={{ y: -8 }}
      layout
    >
      <div className="product-card-header">
        <div className={`product-category-icon icon-${product.category}`}>
          <IconComponent />
        </div>
        <div className="product-card-actions">
          <Link to={`/product/${product._id}`} className="card-action-btn view" title="View">
            <FiEye />
          </Link>
          <Link to={`/edit/${product._id}`} className="card-action-btn edit" title="Edit">
            <FiEdit2 />
          </Link>
          <button
            className="card-action-btn delete"
            onClick={() => onDelete && onDelete(product)}
            title="Delete"
          >
            <FiTrash2 />
          </button>
        </div>
      </div>

      <Link to={`/product/${product._id}`}>
        <h3 className="product-name">{product.name}</h3>
      </Link>

      {(product.labelName || product.color || (product.sizes && product.sizes.length > 0)) && (
        <div className="product-card-tags">
          {product.labelName && (
            <span className="product-tag product-tag-label">{product.labelName}</span>
          )}
          {product.color && (
            <span className="product-tag product-tag-color">
              <span
                className="product-tag-swatch"
                style={{ backgroundColor: product.color.startsWith('#') ? product.color : undefined }}
              />
              {product.color}
            </span>
          )}
          {product.sizes && product.sizes.length > 0 && (
            <span className="product-tag product-tag-sizes">
              {product.sizes.length} {product.sizes.length === 1 ? 'size' : 'sizes'}
            </span>
          )}
        </div>
      )}

      <p className="product-description">{product.description}</p>

      <div className="product-card-footer">
        <span className="product-price">{formatPrice(product.price)}</span>
        <div className="product-meta">
          <span className={`product-stock ${product.stock > 0 ? 'stock-in' : 'stock-out'}`}>
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
