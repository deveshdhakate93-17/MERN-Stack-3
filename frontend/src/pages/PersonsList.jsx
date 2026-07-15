import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiUsers, FiPlus, FiChevronRight, FiTrash2 } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { getAllPersons, deletePerson } from '../services/api';
import DeleteModal from '../components/DeleteModal';
import SkeletonGrid from '../components/SkeletonGrid';

const formatCurrency = (value) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

const PersonsList = () => {
  const [persons, setPersons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPersons = async () => {
      try {
        const res = await getAllPersons();
        setPersons(res.data || []);
      } catch (error) {
        console.error('Failed to fetch persons:', error);
        toast.error('Failed to load people list');
      } finally {
        setLoading(false);
      }
    };
    fetchPersons();
  }, []);

  const handleDeleteClick = (e, person) => {
    e.stopPropagation(); // Prevent row navigation
    setDeleteTarget(person);
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget || isDeleting) return;
    setIsDeleting(true);
    try {
      await deletePerson(deleteTarget._id);
      setPersons((prev) => prev.filter((p) => p._id !== deleteTarget._id));
      toast.success(`"${deleteTarget.name}" deleted successfully`);
      setDeleteTarget(null);
    } catch (error) {
      toast.error(error.message || 'Failed to delete person');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleDeleteCancel = () => {
    if (!isDeleting) setDeleteTarget(null);
  };

  return (
    <div className="page-container">
      {/* ── Page Header ── */}
      <motion.div
        className="page-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <div className="persons-list-header">
          <div>
            <h1 className="page-title">People</h1>
            <p className="page-subtitle">Track workers, vendors, and their payment ledgers</p>
          </div>
          <Link to="/add" className="btn btn-primary persons-add-btn" id="add-product-btn">
            <FiPlus /> Add Product
          </Link>
        </div>
      </motion.div>

      {/* ── Content ── */}
      {loading ? (
        <SkeletonGrid count={4} />
      ) : persons.length > 0 ? (
        <motion.div
          className="ledger-table-wrapper"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {/* ─── Desktop Table (hidden on mobile) ─── */}
          <table className="ledger-table persons-desktop-table" id="persons-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Brand / Label</th>
                <th>Products</th>
                <th>Total Value</th>
                <th>Total Paid</th>
                <th>Pending</th>
                <th>{/* actions */}</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {persons.map((person, index) => (
                  <motion.tr
                    key={person._id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3, delay: index * 0.04 }}
                    onClick={() => navigate(`/person/${person._id}`)}
                    className="clickable-row"
                  >
                    <td>
                      <div className="table-person-cell">
                        <div className="person-avatar-sm">
                          <FiUsers />
                        </div>
                        <span className="table-person-name-main">{person.name}</span>
                      </div>
                    </td>
                    <td>{person.brandLabel || '—'}</td>
                    <td>{person.productCount || 0}</td>
                    <td>{formatCurrency(person.totalValue || 0)}</td>
                    <td className="text-emerald">{formatCurrency(person.totalPaid || 0)}</td>
                    <td>
                      <span className={`pending-badge ${person.pendingAmount > 0 ? 'pending-due' : 'pending-clear'}`}>
                        {formatCurrency(person.pendingAmount || 0)}
                      </span>
                    </td>
                    <td>
                      <div className="persons-row-actions">
                        <button
                          className="persons-delete-btn"
                          onClick={(e) => handleDeleteClick(e, person)}
                          title={`Delete ${person.name}`}
                          aria-label={`Delete ${person.name}`}
                          id={`delete-person-${person._id}`}
                        >
                          <FiTrash2 />
                        </button>
                        <FiChevronRight className="row-arrow" />
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>

          {/* ─── Mobile Cards (hidden on desktop) ─── */}
          <div className="persons-mobile-list">
            <AnimatePresence>
              {persons.map((person, index) => (
                <motion.div
                  key={person._id}
                  className="person-mobile-card"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3, delay: index * 0.04 }}
                  onClick={() => navigate(`/person/${person._id}`)}
                  id={`person-card-${person._id}`}
                >
                  {/* Card top row: avatar + name + actions */}
                  <div className="person-card-top">
                    <div className="person-card-identity">
                      <div className="person-card-avatar">
                        <FiUsers />
                      </div>
                      <div className="person-card-name-block">
                        <span className="person-card-name">{person.name}</span>
                        {person.brandLabel && (
                          <span className="person-card-brand">{person.brandLabel}</span>
                        )}
                      </div>
                    </div>
                    <div className="person-card-actions">
                      <button
                        className="persons-delete-btn"
                        onClick={(e) => handleDeleteClick(e, person)}
                        title={`Delete ${person.name}`}
                        aria-label={`Delete ${person.name}`}
                        id={`delete-person-mobile-${person._id}`}
                      >
                        <FiTrash2 />
                      </button>
                      <FiChevronRight className="row-arrow" />
                    </div>
                  </div>

                  {/* Card stat grid */}
                  <div className="person-card-stats">
                    <div className="person-card-stat">
                      <span className="person-card-stat-label">Products</span>
                      <span className="person-card-stat-value">{person.productCount || 0}</span>
                    </div>
                    <div className="person-card-stat">
                      <span className="person-card-stat-label">Total Value</span>
                      <span className="person-card-stat-value">{formatCurrency(person.totalValue || 0)}</span>
                    </div>
                    <div className="person-card-stat">
                      <span className="person-card-stat-label">Total Paid</span>
                      <span className="person-card-stat-value text-emerald">{formatCurrency(person.totalPaid || 0)}</span>
                    </div>
                    <div className="person-card-stat">
                      <span className="person-card-stat-label">Pending</span>
                      <span className={`pending-badge ${person.pendingAmount > 0 ? 'pending-due' : 'pending-clear'}`}>
                        {formatCurrency(person.pendingAmount || 0)}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </motion.div>
      ) : (
        <div className="empty-state">
          <div className="empty-icon">
            <FiUsers />
          </div>
          <h3 className="empty-title">No people yet</h3>
          <p className="empty-text">People are created when you add a product. Go add your first one!</p>
          <Link to="/add" className="btn btn-primary">
            <FiPlus /> Add Product
          </Link>
        </div>
      )}

      {/* ── Delete Confirmation Modal ── */}
      <DeleteModal
        isOpen={!!deleteTarget}
        item={deleteTarget}
        itemLabel="Person"
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteCancel}
      />
    </div>
  );
};

export default PersonsList;
