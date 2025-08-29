import React, { useEffect, useState } from 'react';
import EmployeeItem from './EmployeeItem';
import '../App.css';
import { useNavigate } from 'react-router-dom';


export default function EmployeeList() {
  const [employees, setEmployees] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('employees')) || [];
    setEmployees(stored);
  }, []);

  const handleDelete = (name) => {
    if (window.confirm('Xác nhận xóa nhân viên này?')) {
      const updated = employees.filter(e => e.name !== name);
      localStorage.setItem('employees', JSON.stringify(updated));
      setEmployees(updated);
    }
  };

  return (
    <table className="table table-striped table-hover">
      <thead className="table-primary">
        <tr>
          <th></th>
          <th>Name</th>
          <th>Email</th>
          <th>Address</th>
          <th>Phone</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {employees.map(emp => (
          <EmployeeItem
            key={emp.name}
            employee={emp}
            onEdit={(name) => {
                navigate(`/edit/${name}`);
              }}
            onDelete={handleDelete}
          />
        ))}
      </tbody>
    </table>
  );
}
