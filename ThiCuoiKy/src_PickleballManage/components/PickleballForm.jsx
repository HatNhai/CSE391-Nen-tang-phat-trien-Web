import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function PickleballForm() {
  const navigate = useNavigate();

  const [pickleball, setPickleball] = useState({
    id: '',
    name: '',
    category: '',
    price: '',
    tonKho: '',
    description: ''
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!pickleball.name) { e.name = "Tên sản phẩm không được để trống";
    } else if (pickleball.name.length > 30) {
        e.name = "Tên sản phẩm không được quá 30 ký tự";
    }

    if (!pickleball.tonKho) { e.tonKho = "Tồn kho không được để trống";
    } else if (isNaN(pickleball.tonKho) || Number(pickleball.tonKho) < 10) {
        e.tonKho = "Tồn kho tối thiểu 10 sản phẩm";
    }

    if (!pickleball.description) { e.description = "Mô tả không được để trống";
    } else if (pickleball.description.length < 20) {
        e.description = "Mô tả phải có ít nhất 20 ký tự";
    }

    if (!pickleball.price) e.price = 'Giá không được để trống';
    if (!pickleball.category) e.category = "Danh mục không được để trống";


    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const pickleballs = JSON.parse(localStorage.getItem('pickleballs')) || [];
    pickleballs.push(pickleball);
    localStorage.setItem('pickleballs', JSON.stringify(pickleballs));
    navigate('/');
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="card shadow-sm p-4" style={{ width: '400px' }}>
        <h3 className="mb-4 text-center">Thêm Sản Phẩm</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Tên sản phẩm</label>
            <input
              type="text"
              className={`form-control ${errors.name ? 'is-invalid' : ''}`}
              value={pickleball.name}
              onChange={e => setPickleball({ ...pickleball, name: e.target.value })}
            />
            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
          </div>

          <div className="mb-3">
            <label className="form-label">Danh mục</label>
            <select
            className={`form-select ${errors.category ? 'is-invalid' : ''}`}
            value={pickleball.category}
            onChange={e => setPickleball({ ...pickleball, category: e.target.value })}
            >
                <option value="Vợt Pickleball">Vợt Pickleball</option>
                <option value="Bóng Pickleball">Bóng Pickleball</option>
                <option value="Túi đựng">Túi đựng</option>
                <option value="Quần áo">Quần áo</option>
                <option value="Giày">Giày</option>
            </select>
            {errors.category && <div className="invalid-feedback">{errors.category}</div>}
            </div>

          <div className="mb-3">
            <label className="form-label">Giá (VNĐ)</label>
            <input
              type="text"
              className={`form-control ${errors.price ? 'is-invalid' : ''}`}
              value={pickleball.price}
              onChange={e => setPickleball({ ...pickleball, price: e.target.value })}
            />
            {errors.price && <div className="invalid-feedback">{errors.price}</div>}
          </div>

          <div className="mb-4">
            <label className="form-label">Tồn Kho</label>
            <input
              type="text"
              className={`form-control ${errors.tonKho ? 'is-invalid' : ''}`}
              value={pickleball.tonKho}
              onChange={e => setPickleball({ ...pickleball, tonKho: e.target.value })}
            />
            {errors.tonKho && <div className="invalid-feedback">{errors.tonKho}</div>}
          </div>

          <div className="mb-4">
            <label className="form-label">Mô tả</label>
            <input
              type="text"
              className={`form-control ${errors.description ? 'is-invalid' : ''}`}
              value={pickleball.description}
              onChange={e => setPickleball({ ...pickleball, description: e.target.value })}
            />
            {errors.description && <div className="invalid-feedback">{errors.description}</div>}
          </div>

          <div className="d-flex justify-content-between">
            <button type="submit" className="btn btn-success w-45">
              Lưu
            </button>
            <button
              type="button"
              className="btn btn-secondary w-45"
              onClick={() => navigate('/')}
            >
              Hủy bỏ
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
