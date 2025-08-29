// src/components/TransactionForm.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function TransactionForm() {
  const navigate = useNavigate();

  const [transaction, setTransaction] = useState({
    id: '',
    khachHang: '',
    nhanVien: '',
    soTien: '',
    ngayMua: '',
    ghiChu: ''
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!transaction.id) e.id = 'Mã giao dịch không được để trống';
    if (!transaction.khachHang) e.khachHang = 'Khách hàng không được để trống';
    if (!transaction.nhanVien) e.nhanVien = 'Nhân viên không được để trống';
    if (!transaction.soTien || isNaN(transaction.soTien) || transaction.soTien <= 0) {
      e.soTien = 'Số tiền phải là số lớn hơn 0';
    }
    if (!transaction.ngayMua) e.ngayMua = 'Ngày mua không được để trống';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;

    const transactions = JSON.parse(localStorage.getItem('transactions')) || [];
    transactions.push(transaction);

    localStorage.setItem('transactions', JSON.stringify(transactions));
    navigate(0);
  };

  return (
    <form onSubmit={handleSubmit} className="row g-3">
      <div className="col-12">
        <label className="form-label">Mã giao dịch</label>
        <input
          type="text"
          className="form-control"
          value={transaction.id}
          onChange={e => setTransaction({ ...transaction, id: e.target.value })}
        />
        {errors.id && <div className="text-danger small">{errors.id}</div>}
      </div>

      <div className="col-12">
        <label className="form-label">Khách hàng</label>
        <input
          type="text"
          className="form-control"
          value={transaction.khachHang}
          onChange={e => setTransaction({ ...transaction, khachHang: e.target.value })}
        />
        {errors.khachHang && <div className="text-danger small">{errors.khachHang}</div>}
      </div>

      <div className="col-12">
        <label className="form-label">Nhân viên</label>
        <input
          type="text"
          className="form-control"
          value={transaction.nhanVien}
          onChange={e => setTransaction({ ...transaction, nhanVien: e.target.value })}
        />
        {errors.nhanVien && <div className="text-danger small">{errors.nhanVien}</div>}
      </div>

      <div className="col-12">
        <label className="form-label">Số tiền</label>
        <input
          type="number"
          className="form-control"
          value={transaction.soTien}
          onChange={e => setTransaction({ ...transaction, soTien: e.target.value })}
        />
        {errors.soTien && <div className="text-danger small">{errors.soTien}</div>}
      </div>

      <div className="col-12">
        <label className="form-label">Ngày mua</label>
        <input
          type="date"
          className="form-control"
          value={transaction.ngayMua}
          onChange={e => setTransaction({ ...transaction, ngayMua: e.target.value })}
        />
        {errors.ngayMua && <div className="text-danger small">{errors.ngayMua}</div>}
      </div>

      <div className="col-12">
        <label className="form-label">Ghi chú</label>
        <textarea
          className="form-control"
          rows="3"
          value={transaction.ghiChu}
          onChange={e => setTransaction({ ...transaction, ghiChu: e.target.value })}
        />
      </div>

      <div className="col-12">
        <button type="submit" className="btn btn-success">
          Thêm giao dịch
        </button>
        <button
          type="button"
          className="btn btn-secondary ms-2"
          onClick={() => navigate('/')}
        >
          Hủy
        </button>
      </div>
    </form>
  );
}
