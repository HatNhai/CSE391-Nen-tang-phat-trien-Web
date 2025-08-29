import { useState, useEffect } from 'react';
import './App.css';
import { Routes, Route, Link } from 'react-router-dom';
import pickleballData from './data';
import PickleballList from './components/PickleballList';
import PickleballForm from './components/PickleballForm';

export default function App() {
  const [ready, setReady] = useState(false);
  const [pickleballs, setPickleballs] = useState([]);

  useEffect(() => {
    const existing = localStorage.getItem('pickleballs');
    if (!existing) {
      localStorage.setItem('pickleballs', JSON.stringify(pickleballData));
      setPickleballs(pickleballData);
    } else {
      setPickleballs(JSON.parse(existing));
    }
    setReady(true);
  }, []);

  if (!ready) {
    return <div>Đang khởi tạo dữ liệu…</div>;
  }

  return (
    <div>
      <nav className="navigation">
        <span className="logo"> Cửa hàng Pickleball</span>
        <div className="btn-group" style={{gap: 15}}>
          <button className="btn btn-outline-primary btn-sm">Tiếng Việt</button>
          <button className="btn btn-outline-secondary btn-sm">English</button>
        </div>
      </nav>

      <div className="table-title">
        <div className="row d-flex justify-content-between align-items-center">
          <div className="col-auto">
            <Link className="btn btn-success me-2" to="/add">
              <i className="material-icons">add</i>
              <span className="ms-1">Thêm sản phẩm</span>
            </Link>
          </div>

          <div className="col-auto">
            <input className="form-control form-control-sm search-input"type="search" placeholder="Tìm kiếm sản phẩm..."/>
          </div>
        </div>
      </div>

      <Routes>
        <Route path="/" element={<PickleballList pickleballs={pickleballs} />} />
        <Route path="/add" element={<PickleballForm />} />
      </Routes>
    </div>
  );
}
