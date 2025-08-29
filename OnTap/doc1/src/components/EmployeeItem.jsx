import React from 'react';
import '../App.css';
export default function EmployeeItem({ employee, onEdit, onDelete }) {
  return (
    <tr>
      <td>
        <input type="checkbox" />
      </td>
      <td>{employee.name}</td>
      <td>{employee.email}</td>
      <td>{employee.address}</td>
      <td>{employee.phone}</td>
      <td>
        <button className="btn btn-warning btn-sm me-2" onClick={() => onEdit(employee.name)}>
          <i className="fas fa-edit"></i>
        </button>
        <button className="btn btn-danger btn-sm" onClick={() => onDelete(employee.name)}>
          <i className="fas fa-trash"></i>
        </button>
      </td>
      </tr>
  );
}
