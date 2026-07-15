import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { FiArrowLeft, FiPlus, FiUser, FiPhone, FiDollarSign, FiCheckCircle, FiAlertCircle, FiEdit2 } from 'react-icons/fi';
import { getPersonProfile, addPayment } from '../services/api';
import PaymentModal from '../components/PaymentModal';
import SkeletonGrid from '../components/SkeletonGrid';

const formatCurrency = (value) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

const PersonProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [person, setPerson] = useState(null);
  const [products, setProducts] = useState([]);
  const [totalValue, setTotalValue] = useState(0);
  const [totalPaid, setTotalPaid] = useState(0);
  const [pendingAmount, setPendingAmount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const fetchProfile = async () => {
    try {
      const res = await getPersonProfile(id);
      setPerson(res.person);
      setProducts(res.products || []);
      setTotalValue(res.totalValue || 0);
      setTotalPaid(res.totalPaid || 0);
      setPendingAmount(res.pendingAmount || 0);
    } catch (error) {
      toast.error('Person not found');
      navigate('/persons');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, [id]);

  const handleAddPayment = async (paymentData) => {
    try {
      const res = await addPayment(id, paymentData);
      setPerson(res.person);
      setTotalPaid(res.totalPaid);
      setPendingAmount(res.pendingAmount);
      setShowPaymentModal(false);
      toast.success('Payment recorded successfully!');
    } catch (error) {
      toast.error(error.message || 'Failed to record payment');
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

  if (!person) return null;

  return (
    <div className="page-container">
      {/* Back button */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        style={{ marginBottom: '1.5rem' }}
      >
        <Link to="/persons" className="btn btn-secondary btn-sm" id="back-to-persons">
          <FiArrowLeft /> Back to People
        </Link>
      </motion.div>

      {/* Person Header */}
      <motion.div
        className="person-profile-header"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="person-profile-avatar">
          <FiUser />
        </div>
        <div className="person-profile-info">
          <h1 className="person-profile-name">{person.name}</h1>
          {person.brandLabel && (
            <p className="person-profile-brand">{person.brandLabel}</p>
          )}
          {person.contactNumber && (
            <p className="person-profile-contact">
              <FiPhone /> {person.contactNumber}
            </p>
          )}
        </div>
      </motion.div>

      {/* Stat Cards */}
      <div className="person-stats-grid">
        <motion.div
          className="person-stat-card person-stat-total"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <div className="person-stat-icon">
            <FiDollarSign />
          </div>
          <p className="person-stat-label">Total Value</p>
          <p className="person-stat-value">{formatCurrency(totalValue)}</p>
        </motion.div>

        <motion.div
          className="person-stat-card person-stat-paid"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <div className="person-stat-icon">
            <FiCheckCircle />
          </div>
          <p className="person-stat-label">Total Paid</p>
          <p className="person-stat-value">{formatCurrency(totalPaid)}</p>
        </motion.div>

        <motion.div
          className={`person-stat-card ${pendingAmount > 0 ? 'person-stat-pending' : 'person-stat-clear'}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          <div className="person-stat-icon">
            <FiAlertCircle />
          </div>
          <p className="person-stat-label">Pending Amount</p>
          <p className="person-stat-value">{formatCurrency(pendingAmount)}</p>
        </motion.div>
      </div>

      {/* Product History (Ledger) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <div className="section-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <h2 className="section-title">Product History (Ledger)</h2>
            <span className="section-count">{products.length} entries</span>
          </div>
          <button
            className="btn btn-primary btn-sm"
            onClick={() => navigate(`/add?personId=${person._id}`)}
            id="profile-add-entry-btn"
          >
            <FiPlus /> Add Entry
          </button>
        </div>

        {products.length > 0 ? (
          <div className="ledger-table-wrapper">
            <table className="ledger-table" id="product-ledger-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Qty</th>
                  <th>Price</th>
                  <th>Total</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p._id}>
                    <td className="table-date">
                      {new Date(p.dateAdded || p.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </td>
                    <td>
                      <Link to={`/product/${p._id}`} className="table-person-link">
                        {p.name}
                      </Link>
                      {p.labelName && <span className="table-label-tag">{p.labelName}</span>}
                      {p.notes && (
                        <div className="table-entry-notes" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontStyle: 'italic', marginTop: '0.25rem' }}>
                          {p.notes}
                        </div>
                      )}
                    </td>
                    <td>{p.category}</td>
                    <td>{p.stock}</td>
                    <td>{formatCurrency(p.price)}</td>
                    <td className="table-total">{formatCurrency(p.totalAmount || p.price * p.stock)}</td>
                    <td>
                      <button
                        onClick={() => navigate(`/edit/${p._id}`)}
                        className="table-action-btn edit"
                        title="Edit Entry"
                      >
                        <FiEdit2 />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan="5" style={{ textAlign: 'right', fontWeight: 700 }}>Grand Total</td>
                  <td className="table-total">{formatCurrency(totalValue)}</td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
          </div>
        ) : (
          <p className="text-muted" style={{ padding: '2rem 0' }}>No products linked yet.</p>
        )}
      </motion.div>

      {/* Payment History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <div className="section-header">
          <h2 className="section-title">Payment History</h2>
          <button
            className="btn btn-primary btn-sm"
            onClick={() => setShowPaymentModal(true)}
            id="record-payment-btn"
          >
            <FiPlus /> Record Payment
          </button>
        </div>

        {person.payments && person.payments.length > 0 ? (
          <div className="ledger-table-wrapper">
            <table className="ledger-table" id="payment-history-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Note</th>
                </tr>
              </thead>
              <tbody>
                {[...person.payments].reverse().map((pay, i) => (
                  <tr key={pay._id || i}>
                    <td className="table-date">
                      {new Date(pay.date).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </td>
                    <td className="text-emerald" style={{ fontWeight: 700 }}>
                      {formatCurrency(pay.amount)}
                    </td>
                    <td>{pay.note || '—'}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td style={{ fontWeight: 700 }}>Total Paid</td>
                  <td className="text-emerald" style={{ fontWeight: 700 }}>
                    {formatCurrency(totalPaid)}
                  </td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
          </div>
        ) : (
          <p className="text-muted" style={{ padding: '2rem 0' }}>No payments recorded yet.</p>
        )}
      </motion.div>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        onSubmit={handleAddPayment}
        personName={person.name}
      />
    </div>
  );
};

export default PersonProfile;
