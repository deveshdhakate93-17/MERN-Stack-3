import { motion, AnimatePresence } from 'framer-motion';
import { FiAlertTriangle } from 'react-icons/fi';

const DeleteModal = ({ isOpen, product, onConfirm, onCancel }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onCancel}
          id="delete-modal-overlay"
        >
          <motion.div
            className="modal-card"
            initial={{ scale: 0.85, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.85, y: 20, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            onClick={(e) => e.stopPropagation()}
            id="delete-modal-card"
          >
            <div className="modal-icon">
              <FiAlertTriangle />
            </div>
            <h3 className="modal-title">Delete Product</h3>
            <p className="modal-message">
              Are you sure you want to delete{' '}
              <span className="modal-product-name">
                "{product?.name}"
              </span>
              ? This action cannot be undone.
            </p>
            <div className="modal-actions">
              <button
                className="btn btn-secondary"
                onClick={onCancel}
                id="cancel-delete-btn"
              >
                Cancel
              </button>
              <button
                className="btn btn-danger"
                onClick={onConfirm}
                id="confirm-delete-btn"
              >
                Delete
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DeleteModal;
