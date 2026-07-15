import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { FiUser, FiPlus, FiChevronRight, FiSearch } from 'react-icons/fi';
import { createProduct, getAllPersons, createOrGetPerson, getPersonProfile } from '../services/api';
import ProductForm from '../components/ProductForm';

const AddProduct = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const personIdParam = searchParams.get('personId');

  const [step, setStep] = useState(1); // 1 = select person, 2 = product form
  const [persons, setPersons] = useState([]);
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewPersonForm, setShowNewPersonForm] = useState(false);
  const [newPerson, setNewPerson] = useState({ name: '', brandLabel: '', contactNumber: '' });
  const [creatingPerson, setCreatingPerson] = useState(false);
  const [loadingPersonParam, setLoadingPersonParam] = useState(!!personIdParam);

  useEffect(() => {
    const fetchPersons = async () => {
      try {
        const res = await getAllPersons();
        setPersons(res.data || []);
      } catch (error) {
        console.error('Failed to fetch persons:', error);
      }
    };
    fetchPersons();
  }, []);

  useEffect(() => {
    const fetchSelectedPerson = async () => {
      if (personIdParam) {
        try {
          const res = await getPersonProfile(personIdParam);
          if (res.person) {
            setSelectedPerson(res.person);
            setStep(2);
          }
        } catch (error) {
          toast.error('Failed to fetch the linked person');
          console.error(error);
        } finally {
          setLoadingPersonParam(false);
        }
      }
    };
    fetchSelectedPerson();
  }, [personIdParam]);

  const filteredPersons = persons.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (p.brandLabel && p.brandLabel.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleSelectPerson = (person) => {
    setSelectedPerson(person);
    setStep(2);
  };

  const handleCreatePerson = async () => {
    if (!newPerson.name.trim()) {
      toast.error('Person name is required');
      return;
    }
    setCreatingPerson(true);
    try {
      const res = await createOrGetPerson(newPerson);
      setSelectedPerson(res.person);
      // Add to local list if new
      setPersons((prev) => {
        const exists = prev.find((p) => p._id === res.person._id);
        return exists ? prev : [...prev, res.person];
      });
      setStep(2);
      toast.success(`Person "${res.person.name}" ready`);
    } catch (error) {
      toast.error(error.message || 'Failed to create person');
    } finally {
      setCreatingPerson(false);
    }
  };

  const handleSubmit = async (formData) => {
    try {
      const res = await createProduct({ ...formData, person: selectedPerson._id });
      toast.success(`"${res.product.name}" created successfully!`);
      navigate(`/person/${selectedPerson._id}`);
    } catch (error) {
      toast.error(error.message || 'Failed to create product');
      throw error;
    }
  };

  if (loadingPersonParam) {
    return (
      <div className="page-container">
        <div style={{ textAlign: 'center', padding: '5rem' }}>
          <p className="text-secondary">Loading details of the linked person...</p>
        </div>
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
        <h1 className="page-title">Add New Product</h1>
        <p className="page-subtitle">
          {step === 1
            ? 'Step 1: Select or create a person to link this product to'
            : `Step 2: Fill product details for ${selectedPerson?.name}`}
        </p>

        {/* Step indicators */}
        <div className="step-indicators">
          <div className={`step-dot ${step >= 1 ? 'step-dot-active' : ''}`}>
            <FiUser />
            <span>Person</span>
          </div>
          <FiChevronRight className="step-arrow" />
          <div className={`step-dot ${step >= 2 ? 'step-dot-active' : ''}`}>
            <FiPlus />
            <span>Product</span>
          </div>
        </div>
      </motion.div>

      {step === 1 ? (
        <motion.div
          className="form-card"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Search existing persons */}
          <div className="person-search-section">
            <h3 className="person-section-title">Select Existing Person</h3>
            <div className="person-search-wrapper">
              <FiSearch className="person-search-icon" />
              <input
                type="text"
                className="form-input person-search-input"
                placeholder="Search by name or brand..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                id="person-search"
              />
            </div>

            <div className="person-list">
              {filteredPersons.length > 0 ? (
                filteredPersons.map((person) => (
                  <button
                    key={person._id}
                    className="person-list-item"
                    onClick={() => handleSelectPerson(person)}
                    type="button"
                  >
                    <div className="person-list-avatar">
                      <FiUser />
                    </div>
                    <div className="person-list-info">
                      <span className="person-list-name">{person.name}</span>
                      {person.brandLabel && (
                        <span className="person-list-brand">{person.brandLabel}</span>
                      )}
                    </div>
                    <FiChevronRight className="person-list-arrow" />
                  </button>
                ))
              ) : (
                <p className="person-list-empty">
                  {searchQuery ? 'No matching persons found' : 'No persons yet — create one below'}
                </p>
              )}
            </div>
          </div>

          {/* Divider */}
          <div className="person-divider">
            <span>OR</span>
          </div>

          {/* Create new person */}
          {!showNewPersonForm ? (
            <button
              className="btn btn-secondary btn-lg"
              onClick={() => setShowNewPersonForm(true)}
              type="button"
              style={{ width: '100%' }}
              id="show-new-person-btn"
            >
              <FiPlus /> Add New Person
            </button>
          ) : (
            <div className="person-new-form">
              <h3 className="person-section-title">Create New Person</h3>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label" htmlFor="personName">Name *</label>
                  <input
                    type="text"
                    id="personName"
                    className="form-input"
                    value={newPerson.name}
                    onChange={(e) => setNewPerson((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g. Rahul Kumar"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="personBrand">Brand / Label</label>
                  <input
                    type="text"
                    id="personBrand"
                    className="form-input"
                    value={newPerson.brandLabel}
                    onChange={(e) => setNewPerson((prev) => ({ ...prev, brandLabel: e.target.value }))}
                    placeholder="e.g. Nike, Zara"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="personContact">Contact Number</label>
                  <input
                    type="text"
                    id="personContact"
                    className="form-input"
                    value={newPerson.contactNumber}
                    onChange={(e) => setNewPerson((prev) => ({ ...prev, contactNumber: e.target.value }))}
                    placeholder="e.g. 9876543210"
                  />
                </div>
                <div className="form-group">
                  <button
                    className="btn btn-primary btn-lg"
                    onClick={handleCreatePerson}
                    disabled={creatingPerson}
                    type="button"
                    style={{ width: '100%', marginTop: '1.5rem' }}
                    id="create-person-btn"
                  >
                    {creatingPerson ? 'Creating...' : 'Create & Continue'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      ) : (
        <>
          {/* Selected person badge */}
          <motion.div
            className="selected-person-badge"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <FiUser />
            <span>Linked to: <strong>{selectedPerson?.name}</strong></span>
            {selectedPerson?.brandLabel && (
              <span className="selected-person-brand">({selectedPerson.brandLabel})</span>
            )}
            {!personIdParam && (
              <button
                className="btn btn-sm btn-secondary"
                onClick={() => { setStep(1); setSelectedPerson(null); }}
                type="button"
              >
                Change
              </button>
            )}
          </motion.div>

          <ProductForm onSubmit={handleSubmit} />
        </>
      )}
    </div>
  );
};

export default AddProduct;
