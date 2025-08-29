function formatDate(d) {
  if (!d) return "";
  const [y, m, day] = d.split("-");
  return `${day}/${m}/${y}`;
}

export default function TaskItem({ task }) {
  return (
    <li
      className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 shadow-sm flex items-start justify-between"
    >
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={task.completed}
          className="mt-1 accent-purple-600 w-4 h-4"
        />
        <div>
          <h3
            className={`font-medium text-base ${
              task.completed ? "line-through text-gray-400" : ""
            }`}
          >
            {task.title}
          </h3>
          {task.description && (
            <p
              className={`text-sm ${
                task.completed ? "text-gray-400" : "text-gray-600"
              }`}
            >
              {task.description}
            </p>
          )}
          {task.dueDate && (
            <p
              className={`text-sm mt-1 ${
                task.completed ? "text-gray-400" : "text-gray-500"
              }`}
            >
              Đến hạn: {formatDate(task.dueDate)}
            </p>
          )}
        </div>
      </div>

      <div className="flex gap-2">
        <button
          className="px-3 py-1 text-sm rounded-md border border-gray-300 hover:bg-gray-100"
        >
          Sửa
        </button>
        <button
          className="px-3 py-1 text-sm rounded-md border border-red-300 text-red-600 hover:bg-red-50"
        >
          Xóa
        </button>
      </div>
    </li>
  );
}