import { useState, useMemo } from "react";

function todayString() {
  const d = new Date();
  return d.toISOString().split("T")[0];
}

export default function TaskForm({ onSubmit }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [errors, setErrors] = useState({});

  const minDate = useMemo(() => todayString(), []);

  // Validate
  const validate = () => {
    const err = {};
    if (!title.trim()) err.title = "Tiêu đề không được để trống.";
    else if (title.trim().length > 50) err.title = "Tiêu đề tối đa 50 ký tự.";

    if (dueDate) {
      const selected = new Date(dueDate);
      const today = new Date(minDate);
      if (selected < today) err.dueDate = "Ngày hạn không được nhỏ hơn ngày hiện tại.";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      dueDate: dueDate || "",
      completed: false,
    };

    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(payload);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    // reset form sau khi thêm
    setTitle("");
    setDescription("");
    setDueDate("");

    if (onSubmit) onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="mb-3">
        <label className="form-label">Tiêu đề công việc *</label>
        <input
          type="text"
          className={`form-control ${errors.title ? "is-invalid" : ""}`}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Nhập tiêu đề (tối đa 50 ký tự)"
        />
        {errors.title && <div className="text-danger mt-1">{errors.title}</div>}
      </div>

      <div className="mb-3">
        <label className="form-label">Mô tả công việc</label>
        <textarea
          className="form-control"
          rows="3"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Mô tả chi tiết (tùy chọn)"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Ngày hạn</label>
        <input
          type="date"
          className={`form-control ${errors.dueDate ? "is-invalid" : ""}`}
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          min={minDate}
        />
        {errors.dueDate && <div className="text-danger mt-1">{errors.dueDate}</div>}
      </div>

      <button type="submit" className="btn btn-primary">
        Thêm công việc
      </button>
    </form>
  );
}
