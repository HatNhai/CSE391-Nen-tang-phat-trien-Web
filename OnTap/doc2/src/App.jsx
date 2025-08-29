import { useState, useEffect } from 'react';
import transactionData from './data.js';
import TransactionList from './components/TransactionList';
import TransactionForm from './components/TransactionForm';
import { Routes, Route, Link } from 'react-router-dom';

import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  const [ready, setReady] = useState(false);
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const existing = localStorage.getItem('transactions');
    if (!existing) {
      localStorage.setItem('transactions', JSON.stringify(transactionData));
      setTransactions(transactionData);
    } else {
      setTransactions(JSON.parse(existing));
    }
    setReady(true);
  }, []);

  if (!ready) {
    return <div>Đang khởi tạo dữ liệu…</div>;
  }

  return (
    <div>
      {/* Header */}
      <nav className="navbar navbar-dark bg-dark px-3">
        <span className="navbar-brand mb-0 h6">Trường Đại học Thủy Lợi</span>
        <ul className="nav">
          <li className="nav-item">
            <Link to="/" className="nav-link text-white">Trang chủ</Link>
          </li>
          <li className="nav-item">
            <Link to="/" className="nav-link text-white">Quản lý cửa hàng</Link>
          </li>
        </ul>
        <form className="d-flex ms-auto"role="search" style={{ gap: '10px' }}>
          <input className="form-control form-control-sm" type="search" placeholder="Nhập nội dung tìm kiếm"/>
          <button className="btn btn-outline-light btn-sm" type="submit">TÌM KIẾM</button>
        </form>
      </nav>

      {/* Toolbar */}
      <div className="container mt-3">
        <div className="d-flex align-items-center mb-3" style={{ gap: '10px' }}>
          <Link to="/add" className="btn btn-primary btn-sm">THÊM</Link>
          <button className="btn btn-secondary btn-sm">XUẤT RA FILE</button>

          <div className="d-flex align-items-center ms-3" style={{ gap: '5px' }}>
            <button className="btn btn-light btn-sm">➤</button>
            <input
              type="text"
              className="form-control form-control-sm"
              placeholder="Tìm kiếm giao dịch"
            />
            <button className="btn btn-outline-secondary btn-sm">🔍</button>
          </div>

          <div className="ms-auto d-flex align-items-center">
            <label className="me-2">Kết quả</label>
            <select className="form-select form-select-sm" style={{ width: '80px' }}>
              <option>5</option>
              <option>10</option>
              <option>20</option>
            </select>
          </div>
        </div>

        {/* Nội dung chính */}
        <h5>Danh sách giao dịch</h5>
        <Routes>
          <Route path="/" element={<TransactionList transactions={transactions} />} />
          <Route path="/add" element={<TransactionForm />} />
          {/* <Route path="/edit/:id" element={<TransactionForm editMode={true} />} /> */}
        </Routes>


        {/* Footer */}
        <div className="d-flex justify-content-between align-items-center mt-3">
          {/* Pagination bên trái */}
          <nav>
            <ul className="pagination pagination-sm mb-0">
              <li className="page-item disabled">
                <button className="page-link">&laquo;</button>
              </li>
              <li className="page-item active">
                <button className="page-link">1</button>
              </li>
              <li className="page-item">
                <button className="page-link">2</button>
              </li>
              <li className="page-item">
                <button className="page-link">3</button>
              </li>
              <li className="page-item">
                <button className="page-link">4</button>
              </li>
              <li className="page-item">
                <button className="page-link">5</button>
              </li>
              <li className="page-item">
                <button className="page-link">6</button>
              </li>
              <li className="page-item">
                <button className="page-link">&rsaquo;</button>
              </li>
              <li className="page-item">
                <button className="page-link">&raquo;</button>
              </li>
            </ul>
          </nav>

          {/* Text bên phải */}
          <span className="text-muted small">
            Kết quả 1 trong 20 trang
          </span>
        </div>
      </div>
    </div>
  );
}

export default App;
