import { useState, useEffect } from 'react';
import { fetchPeople, updatePerson, deletePerson } from '../api.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ERROR_MESSAGES = {
  EMAIL_ALREADY_EXISTS: 'This email is already registered.',
  INVALID_EMAIL_FORMAT: 'Please enter a valid email address.',
  PERSON_NOT_FOUND: 'Person not found.',
  SERVER_ERROR: 'An unexpected error occurred.',
};

function PeoplePage() {
  const [people, setPeople] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);
  const [editingPerson, setEditingPerson] = useState(null);
  const [editForm, setEditForm] = useState({ full_name: '', email: '' });
  const [editErrors, setEditErrors] = useState({});
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  async function loadPeople() {
    try {
      const data = await fetchPeople();
      setPeople(data);
    } catch {
      setMessage({ type: 'error', text: 'Failed to load people.' });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPeople();
  }, []);

  function handleEditClick(person) {
    setEditingPerson(person);
    setEditForm({ full_name: person.full_name, email: person.email });
    setEditErrors({});
    setMessage(null);
  }

  function validateEdit() {
    const errs = {};
    if (!editForm.full_name.trim()) errs.full_name = 'Full name is required.';
    if (!editForm.email.trim()) {
      errs.email = 'Email is required.';
    } else if (!EMAIL_REGEX.test(editForm.email)) {
      errs.email = 'Please enter a valid email address.';
    }
    return errs;
  }

  async function handleEditSubmit(e) {
    e.preventDefault();
    const errs = validateEdit();
    setEditErrors(errs);
    if (Object.keys(errs).length > 0) return;

    try {
      await updatePerson(editingPerson.id, {
        full_name: editForm.full_name.trim(),
        email: editForm.email.trim(),
      });
      setEditingPerson(null);
      setMessage({ type: 'success', text: 'Person updated successfully!' });
      loadPeople();
    } catch (err) {
      const errorKey = err?.error || 'SERVER_ERROR';
      setMessage({
        type: 'error',
        text: ERROR_MESSAGES[errorKey] || ERROR_MESSAGES.SERVER_ERROR,
      });
    }
  }

  async function handleDelete(id) {
    try {
      await deletePerson(id);
      setDeleteConfirm(null);
      setMessage({ type: 'success', text: 'Person deleted successfully!' });
      loadPeople();
    } catch (err) {
      const errorKey = err?.error || 'SERVER_ERROR';
      setMessage({
        type: 'error',
        text: ERROR_MESSAGES[errorKey] || ERROR_MESSAGES.SERVER_ERROR,
      });
      setDeleteConfirm(null);
    }
  }

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div>
      <h1>Registered People</h1>

      {message && (
        <div className={`message ${message.type}`}>{message.text}</div>
      )}

      {people.length === 0 ? (
        <p style={{ color: '#888', padding: '20px 0' }}>No people registered yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Full Name</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {people.map((person) => (
              <tr key={person.id}>
                <td>{person.id}</td>
                <td>{person.full_name}</td>
                <td>{person.email}</td>
                <td>
                  <div className="actions">
                    <button
                      className="btn-success btn-sm"
                      onClick={() => handleEditClick(person)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn-danger btn-sm"
                      onClick={() => setDeleteConfirm(person)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Edit Modal */}
      {editingPerson && (
        <div className="modal-overlay" onClick={() => setEditingPerson(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Edit Person</h2>
            <form onSubmit={handleEditSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="editName">Full Name *</label>
                <input
                  id="editName"
                  type="text"
                  value={editForm.full_name}
                  onChange={(e) =>
                    setEditForm({ ...editForm, full_name: e.target.value })
                  }
                />
                {editErrors.full_name && (
                  <div className="error-text">{editErrors.full_name}</div>
                )}
              </div>
              <div className="form-group">
                <label htmlFor="editEmail">Email *</label>
                <input
                  id="editEmail"
                  type="email"
                  value={editForm.email}
                  onChange={(e) =>
                    setEditForm({ ...editForm, email: e.target.value })
                  }
                />
                {editErrors.email && (
                  <div className="error-text">{editErrors.email}</div>
                )}
              </div>
              <div className="modal-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setEditingPerson(null)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirm && (
        <div className="modal-overlay" onClick={() => setDeleteConfirm(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Confirm Deletion</h2>
            <p>
              Are you sure you want to delete <strong>{deleteConfirm.full_name}</strong>?
              This action cannot be undone.
            </p>
            <div className="modal-actions">
              <button
                className="btn-secondary"
                onClick={() => setDeleteConfirm(null)}
              >
                Cancel
              </button>
              <button
                className="btn-danger"
                onClick={() => handleDelete(deleteConfirm.id)}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default PeoplePage;
