// src/components/EmployeeForm.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

export default function EmployeeForm({ editMode }) {
  const navigate = useNavigate();
  const { name } = useParams();
  

  const [employee, setEmployee] = useState({
    name: '',
    email: '',
    address: '',
    phone: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editMode && name) {
      const employees = JSON.parse(localStorage.getItem('employees')) || [];
      const found = employees.find(s => s.name === name);
      if (found) setEmployee(found);
    }
  }, [editMode, name]);

  const validate = () => {
    const e = {};
    if (!employee.name) e.name = 'Ten khong duoc de trong!';
    if (!employee.email || !/\S+@\S+\.\S+/.test(employee.email)) e.email = 'Email khong duoc de trong!';
    if (!employee.address) e.address = 'Dia chi khong duoc de trong!';
    if (!employee.phone) e.phone = 'Dien thoai khong duoc de trong!';
    setErrors(e);
    return Object.keys(e).length === 0;


  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const employees = JSON.parse(localStorage.getItem('employees')) || [];

    if (editMode) {
      const index = employees.findIndex(emp => emp.name === name);
        employees[index] = employee;
    } else {
      employees.push(employee);
    }

    localStorage.setItem('employees', JSON.stringify(employees));
     navigate('/');
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Tên</label>
        <input
          type="text"
          className="form-control"
          name="name"
          value={employee.name}
          onChange={e => setEmployee({ ...employee, name: e.target.value })}
          disabled={editMode}
        />
        {errors.name && <div className="text-danger small">{errors.name}</div>}
      </div>
      <div className="form-group">
        <label>Email</label>
        <input
          type="email"
          className="form-control"
          name="email"
          value={employee.email}
          onChange={e => setEmployee({ ...employee, email: e.target.value })}
          
        />
        {errors.email && <div className="text-danger small">{errors.email}</div>}
      </div>
      <div className="form-group">
        <label>Địa chỉ</label>
        <input
          type="text"
          className="form-control"
          name="address"
          value={employee.address}
          onChange={e => setEmployee({ ...employee, address: e.target.value })}
        
        />
        {errors.address && <div className="text-danger small">{errors.address}</div>}
      </div>
      <div className="form-group">
        <label>Số điện thoại</label>
        <input
          type="text"
          className="form-control"
          name="phone"
          value={employee.phone}
          onChange={e => setEmployee({ ...employee, phone: e.target.value })}
          
        />
        {errors.phpne && <div className="text-danger small">{errors.phone}</div>}
      </div>
      <button type="submit" className="btn btn-success">
        {editMode ? 'Cập nhật' : 'Thêm'}
      </button>
    </form>
  );
}
