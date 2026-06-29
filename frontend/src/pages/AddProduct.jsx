import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { createProduct } from '../services/api';
import ProductForm from '../components/ProductForm';

const AddProduct = () => {
  const navigate = useNavigate();

  const handleSubmit = async (formData) => {
    try {
      const res = await createProduct(formData);
      toast.success(`"${res.product.name}" created successfully!`);
      navigate('/products');
    } catch (error) {
      toast.error(error.message || 'Failed to create product');
      throw error;
    }
  };

  return (
    <div className="page-container">
      <motion.div
        className="page-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        style={{ textAlign: 'center' }}
      >
        <h1 className="page-title">Add New Product</h1>
        <p className="page-subtitle">Fill in the details to add a new product to your catalog</p>
      </motion.div>

      <ProductForm onSubmit={handleSubmit} />
    </div>
  );
};

export default AddProduct;
