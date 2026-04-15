import { useState, useEffect } from 'react';
import { 
  getAllServices, 
  createService, 
  updateService, 
  deleteService 
} from '../api/services';
import './ServicesCRUD.css';

export default function ServicesCRUD() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingCode, setEditingCode] = useState(null);

  const [formData, setFormData] = useState({
    ServiceCode: '',
    ServiceName: '',
    ServicePrice: ''
  });

  // Fetch all services on component mount
  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllServices();
      setServices(data);
    } catch (err) {
      setError('Failed to load services. Make sure backend is running on port 3000');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.ServiceCode || !formData.ServiceName || !formData.ServicePrice) {
      setError('All fields are required');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      if (isEditing) {
        await updateService(editingCode, formData);
        setIsEditing(false);
        setEditingCode(null);
      } else {
        await createService(formData);
      }
      
      setFormData({ ServiceCode: '', ServiceName: '', ServicePrice: '' });
      setShowForm(false);
      loadServices();
    } catch (err) {
      setError(isEditing ? 'Failed to update service' : 'Failed to create service');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (service) => {
    setFormData({
      ServiceCode: service.ServiceCode,
      ServiceName: service.ServiceName,
      ServicePrice: service.ServicePrice
    });
    setEditingCode(service.ServiceCode);
    setIsEditing(true);
    setShowForm(true);
  };

  const handleDelete = async (code) => {
    if (window.confirm('Are you sure you want to delete this service?')) {
      setLoading(true);
      setError(null);
      try {
        await deleteService(code);
        loadServices();
      } catch (err) {
        setError('Failed to delete service');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setIsEditing(false);
    setEditingCode(null);
    setFormData({ ServiceCode: '', ServiceName: '', ServicePrice: '' });
    setError(null);
  };

  return (
    <div className="crud-container">
      <div className="crud-header">
        <h1>Services Management</h1>
        <p>Manage car services and pricing</p>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="crud-actions">
        {!showForm ? (
          <button 
            className="btn btn-primary"
            onClick={() => setShowForm(true)}
          >
            Add New Service
          </button>
        ) : null}
      </div>

      {/* Form Section */}
      {showForm && (
        <div className="form-card">
          <h2>{isEditing ? 'Edit Service' : 'Add New Service'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="ServiceCode">Service Code</label>
              <input
                type="text"
                id="ServiceCode"
                name="ServiceCode"
                value={formData.ServiceCode}
                onChange={handleInputChange}
                placeholder="e.g., SRV007"
                disabled={isEditing}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="ServiceName">Service Name</label>
              <input
                type="text"
                id="ServiceName"
                name="ServiceName"
                value={formData.ServiceName}
                onChange={handleInputChange}
                placeholder="e.g., Battery Replacement"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="ServicePrice">Service Price</label>
              <input
                type="number"
                id="ServicePrice"
                name="ServicePrice"
                value={formData.ServicePrice}
                onChange={handleInputChange}
                placeholder="e.g., 25000"
                step="0.01"
                required
              />
            </div>

            <div className="form-actions">
              <button 
                type="submit" 
                className="btn btn-success"
                disabled={loading}
              >
                {loading ? 'Saving...' : (isEditing ? 'Update' : 'Create')}
              </button>
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={handleCancel}
                disabled={loading}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Services Table */}
      <div className="table-card">
        <h2>All Services ({services.length})</h2>
        {loading && <p className="loading">Loading...</p>}
        
        {services.length === 0 && !loading ? (
          <p className="no-data">No services found. Create one to get started!</p>
        ) : (
          <div className="table-wrapper">
            <table className="services-table">
              <thead>
                <tr>
                  <th>Service Code</th>
                  <th>Service Name</th>
                  <th>Price</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {services.map(service => (
                  <tr key={service.ServiceCode}>
                    <td><span className="code-badge">{service.ServiceCode}</span></td>
                    <td>{service.ServiceName}</td>
                    <td className="price">{Number(service.ServicePrice).toLocaleString()}</td>
                    <td className="actions">
                      <button 
                        className="btn btn-sm btn-edit"
                        onClick={() => handleEdit(service)}
                      >
                        Edit
                      </button>
                      <button 
                        className="btn btn-sm btn-delete"
                        onClick={() => handleDelete(service.ServiceCode)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
