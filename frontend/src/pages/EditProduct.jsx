import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { FiUser } from 'react-icons/fi';
import { getProductById, updateProduct } from '../services/api';
import ProductForm from '../components/ProductForm';
import SkeletonGrid from '../components/SkeletonGrid';

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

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

  const handleSubmit = async (formData) => {
    try {
      // Preserve the person reference on update
      const payload = { ...formData };
      if (product?.person?._id) {
        payload.person = product.person._id;
      }
      const res = await updateProduct(id, payload);
      toast.success(`"${res.product.name}" updated successfully!`);
      navigate('/products');
    } catch (error) {
      toast.error(error.message || 'Failed to update product');
      throw error;
    }
  };

  if (loading) {
    return (
      <div className="page-container">
        <SkeletonGrid count={1} />
      </div>
    );
  }

  return (
    <div className="page-container">
      <motion.div
        className="page-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        style={{ textAlign: 'center' }}
      >
        <h1 className="page-title">Edit Product</h1>
        <p className="page-subtitle">Update the details of your product</p>
      </motion.div>

      {/* Show linked person */}
      {product?.person && (
        <motion.div
          className="selected-person-badge"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <FiUser />
          <span>Linked to: <strong>{product.person.name}</strong></span>
          {product.person.brandLabel && (
            <span className="selected-person-brand">({product.person.brandLabel})</span>
          )}
          <Link to={`/person/${product.person._id}`} className="btn btn-sm btn-secondary">
            View Profile
          </Link>
        </motion.div>
      )}

      <ProductForm
        initialData={product}
        onSubmit={handleSubmit}
        isEditing
      />
    </div>
  );
};

export default EditProduct;
