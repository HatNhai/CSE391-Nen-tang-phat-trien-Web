import { useNavigate } from "react-router-dom";
import TransactionItem from "./TransactionItem";


export default function TransactionList({ transactions }) {
  const navigate = useNavigate();

  // const handleDelete = (id) => {
  //   if (window.confirm("Bạn có chắc muốn xoá giao dịch này?")) {
  //     let list = JSON.parse(localStorage.getItem("transactions")) || [];
  //     list = list.filter(t => t.id !== id);
  //     localStorage.setItem("transactions", JSON.stringify(list));
  //     navigate(0); 
  //   }
  // };

  return (
    
    <table border="1" cellPadding="8" cellSpacing="0" style={{ borderCollapse: "collapse", width: "100%" }}>
      <thead>
        <tr>
          <th></th>
          <th>ID</th>
          <th>Khách hàng</th>
          <th>Nhân viên</th>
          <th>Số tiền</th>
          <th>Ngày mua</th>
          <th>Hành động</th>
        </tr>
      </thead>
      <tbody>
        {/*Tại đây truyền props từ transactionList xuống Item
        đặt tên là transaction
        // */}
        {transactions.map((t) => (
          <TransactionItem
            key={t.id}
            transaction={t}
            // onDelete={() => handleDelete(t.id)}
            // onEdit={() => {
            //     navigate(`/edit/${t.id}`);
            //   }}
          />
        ))}
      </tbody>
      <tfoot>
        <tr>
          <td colSpan="7">
            <button className="btn btn-danger mt-2">
              <i className="material-icons me-2" style={{ fontSize: "14px" }}>&#xE15C;</i>
              DELETE SELECTED RECORDS
            </button>
          </td>
        </tr>
      </tfoot>
    </table>
    
  );
}
