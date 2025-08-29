import { useState, useEffect } from 'react';
import './App.css';
import { Routes, Route, Link } from 'react-router-dom';
import employeeData from './data';
import EmployeeList from './components/EmployeeList';
import EmployeeForm from './components/EmployeeForm';

export default function App() {
  const [ready, setReady] = useState(false);
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    const existing = localStorage.getItem('employees');
    if (!existing) {
      localStorage.setItem('employees', JSON.stringify(employeeData));
      setEmployees(employeeData);
    } else {
      setEmployees(JSON.parse(existing));
    }
    setReady(true);
  }, []);

  if (!ready) {
    return <div>Đang khởi tạo dữ liệu…</div>;
  }

  return (
    <div>
      <nav className="navigation">
        <span className="logo">TLU</span>
        <ol>
          <li><a href="#">Home</a></li>
          <li><a href="#">Employees</a></li>
        </ol>
        <form className="d-flex" role="search">
          <input
            className="form-control form-control-sm me-2 search-input"
            type="search"
            placeholder="Search"
          />
          <button className="btn btn-outline-success btn-sm" type="submit">Search</button>
        </form>
      </nav>

      <div className="table-title">
        <div className="row">
          <div className="col-sm-6">
            <h2>Manage <b>Employees</b></h2>
          </div>
          <div className="col-sm-6 text-end">
            <Link className="btn btn-primary me-2" to="/add">
              Add New Employee
            </Link>
            <button className="btn btn-danger">
              Delete
            </button>
          </div>
        </div>
      </div>

      <Routes>
        <Route path="/" element={<EmployeeList employees={employees} />} />
        <Route path="/add" element={<EmployeeForm />} />
        <Route path="/edit/:name" element={<EmployeeForm editMode={true} />} />
      </Routes>
    </div>
  );
}
