import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiBox, FiGrid, FiDollarSign, FiTrendingUp, FiArrowRight, FiPlus } from 'react-icons/fi';
import { getProducts, getProductStats } from '../services/api';
import ProductCard from '../components/ProductCard';
import SkeletonGrid from '../components/SkeletonGrid';

const formatCurrency = (value) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

const statIcons = [FiBox, FiGrid, FiDollarSign, FiTrendingUp];

const Home = () => {
  const [stats, setStats] = useState(null);
  const [recentProducts, setRecentProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, productsRes] = await Promise.all([
          getProductStats(),
          getProducts({ sortBy: 'createdAt', order: 'desc', limit: 4 }),
        ]);
        setStats(statsRes.stats);
        setRecentProducts(productsRes.data);
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const statCards = stats
    ? [
        { label: 'Total Products', value: stats.totalProducts, className: 'stat-card-1' },
        { label: 'Categories', value: stats.totalCategories, className: 'stat-card-2' },
        { label: 'Total Revenue', value: formatCurrency(stats.totalRevenue), className: 'stat-card-3' },
        { label: 'Avg Price', value: formatCurrency(stats.avgPrice), className: 'stat-card-4' },
      ]
    : [];

  return (
    <div className="page-container">
      {/* Hero Section */}
      <motion.div
        className="hero-section"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <h1 className="hero-title">Product Management Dashboard</h1>
        <p className="hero-subtitle">
          Manage your entire product catalog with a beautiful, modern interface.
          Track inventory, monitor revenue, and keep everything organized.
        </p>
        <div className="hero-actions">
          <Link to="/add" className="btn btn-primary btn-lg" id="hero-add-btn">
            <FiPlus /> Add Product
          </Link>
          <Link to="/products" className="btn btn-secondary btn-lg" id="hero-browse-btn">
            Browse Products <FiArrowRight />
          </Link>
        </div>
      </motion.div>

      {/* Stat Cards */}
      {stats && (
        <div className="stats-grid">
          {statCards.map((stat, index) => {
            const Icon = statIcons[index];
            return (
              <motion.div
                key={stat.label}
                className={`stat-card ${stat.className}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -4 }}
              >
                <div className="stat-icon">
                  <Icon />
                </div>
                <p className="stat-label">{stat.label}</p>
                <p className="stat-value">{stat.value}</p>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Recent Products */}
      <div className="section-header">
        <h2 className="section-title">Recent Products</h2>
        <Link to="/products" className="btn btn-secondary btn-sm">
          View All <FiArrowRight />
        </Link>
      </div>

      {loading ? (
        <SkeletonGrid count={4} />
      ) : recentProducts.length > 0 ? (
        <div className="products-grid">
          {recentProducts.map((product, index) => (
            <ProductCard key={product._id} product={product} index={index} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-icon">
            <FiBox />
          </div>
          <h3 className="empty-title">No products yet</h3>
          <p className="empty-text">Get started by adding your first product!</p>
          <Link to="/add" className="btn btn-primary">
            <FiPlus /> Add Product
          </Link>
        </div>
      )}
    </div>
  );
};

export default Home;
