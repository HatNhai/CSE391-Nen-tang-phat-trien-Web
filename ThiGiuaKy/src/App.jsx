import { useEffect, useState } from "react";
import tasksData from "./data";
import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [ready, setReady] = useState(false);

  // Lấy dữ liệu từ localStorage
  useEffect(() => {
    const existing = localStorage.getItem("tasks");
    if (!existing) {
      localStorage.setItem("tasks", JSON.stringify(tasksData));
      setTasks(tasksData);
    } else {
      setTasks(JSON.parse(existing));
    }
    setReady(true);
  }, []);

  if (!ready) {
    return <div>Đang khởi tạo dữ liệu…</div>;
  }

  return (
    <div className="container py-4">
      {/* Navbar */}
      <nav
        className="navbar navbar-light bg-white shadow-sm mb-4"
        style={{ width: "100%", paddingLeft: 0, paddingRight: 0 }}
      >
        <div className="container-fluid px-4">
          <span className="navbar-brand mb-0 h1 d-flex align-items-center">
            <span className="me-2 fs-4">☰</span>
            <span className="fs-4 fw-semibold">Task Manager</span>
          </span>
        </div>
      </nav>

      {/* Thống kê */}
      <div className="row g-3 mb-4">
        {["Tổng công việc", "Đã hoàn thành", "Đang thực hiện", "Sắp đến hạn"].map((label, i) => (
          <div className="col-6 col-md-3" key={label}>
            <div className="card text-center">
              <div className="card-body">
                <div className={`display-6 ${i === 1 ? "text-success" : i === 3 ? "text-danger" : ""}`}>
                  0
                </div>
                <div className="text-muted">{label}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Nội dung chính */}
      <div className="row g-4">
        {/* Form bên trái */}
        <div className="col-md-5">
          <div className="card">
            <div className="card-header fw-semibold">Thêm công việc mới</div>
            <div className="card-body">
              <TaskForm />
            </div>
          </div>
        </div>

        {/* Danh sách bên phải */}
        <div className="col-md-7">
          <div className="card">
            <div className="card-header d-flex justify-content-between flex-wrap align-items-center fw-semibold">
              <span>☰ Danh sách công việc</span>
              <div className="d-flex gap-2 flex-wrap">
                <button className="btn btn-sm filter-btn">Tất cả</button>
                <button className="btn btn-sm filter-btn">Đang thực hiện</button>
                <button className="btn btn-sm filter-btn">Đã hoàn thành</button>
                <button className="btn btn-sm filter-btn">Sắp đến hạn</button>
              </div>
            </div>
            <div className="card-body">
              <TaskList tasks={tasks} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
