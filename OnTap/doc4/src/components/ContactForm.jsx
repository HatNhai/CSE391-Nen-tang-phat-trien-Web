import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ContactForm() {
  const navigate = useNavigate();

  const [contact, setContact] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    company: '',
    category: '',
    gioitinh: '',
    ngaysinh: '',
    ghichu: ''
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!contact.name) e.name = 'Họ tên không được để trống';
    if (!contact.phone) e.phone = 'Số điện thoại không được để trống';
    else if (!/^0\d{9}$/.test(contact.phone))
      e.phone = 'SĐT phải bắt đầu bằng 0 và có đúng 10 số';
    if (!contact.email || !/\S+@\S+\.\S+/.test(contact.email))
      e.email = 'Email không hợp lệ';
    if (!contact.company) e.company = 'Công ty không được để trống';
    if (!contact.category) e.category = 'Phân loại không được để trống';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;

    const contactsList = JSON.parse(localStorage.getItem('contacts')) || [];
    contactsList.push(contact);
    localStorage.setItem('contacts', JSON.stringify(contactsList));

    navigate(0);
  };

  return (
    <div className="container mt-4">
      <div className="card border-dark rounded-1">
        <div className="card-header bg-white text-black">
          <h5>Thêm liên hệ mới</h5>
        </div>
        <div className="card-body p-4">
          <form onSubmit={handleSubmit} className="simple-form">
            {/* Họ và tên */}
            <div className="col-md-6 mb-3">
              <label className="form-label fw-bold">Họ và tên</label>
              <input
                type="text"
                className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                value={contact.name}
                onChange={e => setContact({ ...contact, name: e.target.value })}
              />
              {errors.name && <div className="invalid-feedback">{errors.name}</div>}
            </div>

            {/* Số điện thoại */}
            <div className="col-md-6 mb-3">
              <label className="form-label fw-bold">Số điện thoại</label>
              <input
                type="text"
                className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                value={contact.phone}
                onChange={e => setContact({ ...contact, phone: e.target.value })}
              />
              {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
            </div>

            {/* Email */}
            <div className="col-md-6 mb-3">
              <label className="form-label fw-bold">Email</label>
              <input
                type="email"
                className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                value={contact.email}
                onChange={e => setContact({ ...contact, email: e.target.value })}
              />
              {errors.email && <div className="invalid-feedback">{errors.email}</div>}
            </div>

            {/* Địa chỉ */}
            <div className="col-md-6 mb-3">
              <label className="form-label fw-bold">Địa chỉ</label>
              <input
                type="text"
                className="form-control"
                value={contact.address}
                onChange={e => setContact({ ...contact, address: e.target.value })}
              />
            </div>

            {/* Công ty */}
            <div className="col-md-6 mb-3">
              <label className="form-label fw-bold">Công ty</label>
              <input
                type="text"
                className={`form-control ${errors.company ? 'is-invalid' : ''}`}
                value={contact.company}
                onChange={e => setContact({ ...contact, company: e.target.value })}
              />
              {errors.company && <div className="invalid-feedback">{errors.company}</div>}
            </div>

            {/* Phân loại */}
            <div className="col-md-6 mb-3">
              <label className="form-label fw-bold">Phân loại</label>
              <select
                className={`form-select ${errors.category ? 'is-invalid' : ''}`}
                value={contact.category}
                onChange={e => setContact({ ...contact, category: e.target.value })}
              >
                <option value="">-- Chọn phân loại --</option>
                <option value="Khách hàng">Khách hàng</option>
                <option value="Đối tác">Đối tác</option>
                <option value="Nhà cung cấp">Nhà cung cấp</option>
              </select>
              {errors.category && <div className="invalid-feedback">{errors.category}</div>}
            </div>

            {/* Giới tính */}
            <div className="col-md-6 mb-3">
              <label className="form-label fw-bold">Giới tính</label>
              <select
                className="form-select"
                value={contact.gioitinh}
                onChange={e => setContact({ ...contact, gioitinh: e.target.value })}
              >
                <option value="">-- Chọn giới tính --</option>
                <option value="Nam">Nam</option>
                <option value="Nữ">Nữ</option>
                <option value="Khác">Khác</option>
              </select>
            </div>

            {/* Ngày sinh */}
            <div className="col-md-6 mb-3">
              <label className="form-label fw-bold">Ngày sinh</label>
              <input
                type="date"
                className="form-control"
                value={contact.ngaysinh}
                onChange={e => setContact({ ...contact, ngaysinh: e.target.value })}
              />
            </div>

            {/* Ghi chú */}
            <div className="col-12 mb-3">
              <label className="form-label fw-bold">Ghi chú</label>
              <textarea
                className="form-control"
                rows="3"
                value={contact.ghichu}
                onChange={e => setContact({ ...contact, ghichu: e.target.value })}
              ></textarea>
            </div>

            {/* Submit */}
            <div className="d-flex justify-content-between mt-4">
              <button type="submit" className="btn btn-outline-dark px-4">Thêm mới</button>
              <button type="button" className="btn btn-outline-dark px-4" onClick={() => navigate('/')}> Hủy bỏ </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
