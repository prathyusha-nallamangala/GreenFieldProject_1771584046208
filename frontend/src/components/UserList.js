import React from 'react';

const UserList = ({ users }) => {
  if (!users || users.length === 0) {
    return <p>No users found.</p>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>Existing Users</h2>
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {users.map(user => (
          <li key={user._id} style={{
            border: '1px solid #ccc',
            margin: '10px 0',
            padding: '10px',
            borderRadius: '5px',
            textAlign: 'left',
            backgroundColor: user.isDeleted ? '#ffe0e0' : (user.isActive ? '#e0ffe0' : '#ffffdd')
          }}>
            <strong>Name:</strong> {user.firstName} {user.lastName} <br />
            <strong>Employee ID:</strong> {user.employeeId} <br />
            <strong>Email:</strong> {user.email} <br />
            <strong>Roles:</strong> {user.roles.join(', ')} <br />
            <strong>Status:</strong> {user.isDeleted ? 'Deleted' : (user.isActive ? 'Active' : 'Inactive')} <br />
            {user.isDeleted && <small>Deleted At: {new Date(user.deletedAt).toLocaleString()}</small>}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
