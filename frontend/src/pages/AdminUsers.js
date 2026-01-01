import React, { useState, useEffect } from 'react';
import { getUsers, updateUserStatus, deleteUser } from '../services/userService';
import { useAuth } from '../context/AuthContext';
import './AdminUsers.css';

const AdminUsers = () => {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState(''); // 'all', 'customer', 'seller', 'admin'
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    if (user && user.role === 'admin') {
      loadUsers();
    }
  }, [user, filter, page]);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const params = { page, limit: 10 };
      if (filter && filter !== 'all') {
        params.role = filter;
      }
      const response = await getUsers(params);
      setUsers(response.data);
      setTotalPages(response.pages);
    } catch (error) {
      console.error('Error loading users:', error);
      alert('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (userId, currentStatus) => {
    const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
    if (window.confirm(`Are you sure you want to ${newStatus === 'active' ? 'activate' : 'deactivate'} this user?`)) {
      try {
        await updateUserStatus(userId, newStatus);
        loadUsers();
      } catch (error) {
        alert('Failed to update user status');
      }
    }
  };

  const handleDelete = async (userId, userName) => {
    if (window.confirm(`Are you sure you want to delete user "${userName}"? This action cannot be undone.`)) {
      try {
        await deleteUser(userId);
        loadUsers();
      } catch (error) {
        alert(error.response?.data?.message || 'Failed to delete user');
      }
    }
  };

  const getRoleBadgeClass = (role) => {
    const classes = {
      admin: 'badge-admin',
      seller: 'badge-seller',
      customer: 'badge-customer',
    };
    return classes[role] || '';
  };

  const getStatusBadgeClass = (status) => {
    return status === 'active' ? 'badge-active' : 'badge-inactive';
  };

  if (!user || user.role !== 'admin') {
    return <div className="error">Access denied. Admin only.</div>;
  }

  return (
    <div className="admin-users">
      <div className="admin-container">
        <div className="admin-header">
          <h2>User Management</h2>
          <div className="filter-buttons">
            <button
              className={filter === 'all' ? 'active' : ''}
              onClick={() => {
                setFilter('all');
                setPage(1);
              }}
            >
              All
            </button>
            <button
              className={filter === 'customer' ? 'active' : ''}
              onClick={() => {
                setFilter('customer');
                setPage(1);
              }}
            >
              Customers
            </button>
            <button
              className={filter === 'seller' ? 'active' : ''}
              onClick={() => {
                setFilter('seller');
                setPage(1);
              }}
            >
              Sellers
            </button>
            <button
              className={filter === 'admin' ? 'active' : ''}
              onClick={() => {
                setFilter('admin');
                setPage(1);
              }}
            >
              Admins
            </button>
          </div>
        </div>

        {loading ? (
          <div className="loading">Loading users...</div>
        ) : users.length === 0 ? (
          <div className="no-data">No users found</div>
        ) : (
          <>
            <div className="users-table">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Created</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id}>
                      <td>{u.name}</td>
                      <td>{u.email}</td>
                      <td>
                        <span className={`badge ${getRoleBadgeClass(u.role)}`}>
                          {u.role}
                        </span>
                      </td>
                      <td>
                        <span className={`badge ${getStatusBadgeClass(u.status)}`}>
                          {u.status}
                        </span>
                      </td>
                      <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                      <td>
                        <div className="action-buttons">
                          <button
                            onClick={() => handleStatusChange(u.id, u.status)}
                            className={`btn-status ${u.status === 'active' ? 'btn-deactivate' : 'btn-activate'}`}
                            disabled={u.role === 'admin'}
                            title={u.role === 'admin' ? 'Cannot deactivate admin' : ''}
                          >
                            {u.status === 'active' ? 'Deactivate' : 'Activate'}
                          </button>
                          <button
                            onClick={() => handleDelete(u.id, u.name)}
                            className="btn-delete"
                            disabled={u.role === 'admin'}
                            title={u.role === 'admin' ? 'Cannot delete admin' : ''}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {totalPages > 1 && (
              <div className="pagination">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                >
                  Previous
                </button>
                <span>
                  Page {page} of {totalPages}
                </span>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default AdminUsers;

