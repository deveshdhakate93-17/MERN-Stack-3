import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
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
      const res = await updateProduct(id, formData);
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

      <ProductForm
        initialData={product}
        onSubmit={handleSubmit}
        isEditing
      />
    </div>
  );
};

export default EditProduct;
