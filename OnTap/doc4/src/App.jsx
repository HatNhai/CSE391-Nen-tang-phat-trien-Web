import { useState, useEffect } from 'react';
import { Link, Routes, Route, useParams } from 'react-router-dom';
import './App.css';
import ContactsData from './data';
import ContactList from './components/ContactList';
import ContactForm from './components/ContactForm';

function App() {
  const [ready, setReady] = useState(false);
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    // Nạp data.js vào localStorage nếu chưa có
    const existing = localStorage.getItem('contacts');
    if (!existing) {
      localStorage.setItem('contacts', JSON.stringify(ContactsData));
      setContacts(ContactsData);
    } else {
      setContacts(JSON.parse(existing));
    }
    setReady(true);
  }, []);

  if (!ready) return <div>Đang khởi tạo dữ liệu…</div>;

  return (
    <div className="container mt-4">
      <nav className="navbar navbar-expand-lg navbar-light bg-light mb-4">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">Quản lý Danh Bạ</Link>
          <div>
            <select>
              <option>Tiếng Việt</option>
              <option>English</option>
            </select>
            <Link className="" to="/add">Thêm liên hệ</Link>
          </div>
        </div>
      </nav>

      <div className="row">
        {/* Cột trái: danh sách liên hệ */}
        <div className="col-md-6">
          <ContactList contacts={contacts} />
        </div>

        {/* Cột phải: form luôn hiển thị */}
        <div className="col-md-6">
          <ContactForm />
          {/* <Routes>
            <Route path="*" element={<ContactForm />} />
          </Routes> */}
        </div>
      </div>
    </div>
  );
}

export default App;
