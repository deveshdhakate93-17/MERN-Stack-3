import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiBox, FiGrid, FiDollarSign, FiTrendingUp, FiUsers, FiAlertCircle, FiArrowRight, FiPlus, FiEye, FiEdit2 } from 'react-icons/fi';
import { getProducts, getProductStats } from '../services/api';
import SkeletonGrid from '../components/SkeletonGrid';

const formatCurrency = (value) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

const statIcons = [FiBox, FiGrid, FiDollarSign, FiTrendingUp, FiUsers, FiAlertCircle];

const Home = () => {
  const [stats, setStats] = useState(null);
  const [recentProducts, setRecentProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, productsRes] = await Promise.all([
          getProductStats(),
          getProducts({ sortBy: 'createdAt', order: 'desc', limit: 8 }),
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
        { label: 'Total People', value: stats.totalPersons || 0, className: 'stat-card-2' },
        { label: 'Pending Payments', value: formatCurrency(stats.totalPending || 0), className: 'stat-card-4' },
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
          <Link to="/persons" className="btn btn-secondary btn-lg" id="hero-people-btn">
            <FiUsers /> View People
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
                transition={{ duration: 0.4, delay: index * 0.08 }}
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

      {/* Recent Products — Table View */}
      <div className="section-header">
        <h2 className="section-title">Recent Products</h2>
        <Link to="/products" className="btn btn-secondary btn-sm">
          View All <FiArrowRight />
        </Link>
      </div>

      {loading ? (
        <SkeletonGrid count={4} />
      ) : recentProducts.length > 0 ? (
        <motion.div
          className="ledger-table-wrapper"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <table className="ledger-table" id="recent-products-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Person</th>
                <th>Price</th>
                <th>Qty</th>
                <th>Total</th>
                <th>Date Added</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {recentProducts.map((p) => (
                <tr key={p._id}>
                  <td>
                    <span className="table-product-name">{p.name}</span>
                    {p.labelName && <span className="table-label-tag">{p.labelName}</span>}
                    {p.notes && (
                      <div className="table-entry-notes" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontStyle: 'italic', marginTop: '0.25rem' }}>
                        {p.notes}
                      </div>
                    )}
                  </td>
                  <td>
                    {p.person ? (
                      <Link to={`/person/${p.person._id}`} className="table-person-link">
                        {p.person.name}
                      </Link>
                    ) : (
                      <span className="text-muted">—</span>
                    )}
                  </td>
                  <td>{formatCurrency(p.price)}</td>
                  <td>{p.stock}</td>
                  <td className="table-total">{formatCurrency(p.totalAmount || p.price * p.stock)}</td>
                  <td className="table-date">
                    {new Date(p.dateAdded || p.createdAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </td>
                  <td>
                    <div className="table-actions">
                      <button
                        className="table-action-btn view"
                        onClick={() => navigate(`/product/${p._id}`)}
                        title="View"
                      >
                        <FiEye />
                      </button>
                      <button
                        className="table-action-btn edit"
                        onClick={() => navigate(`/edit/${p._id}`)}
                        title="Edit"
                      >
                        <FiEdit2 />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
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
