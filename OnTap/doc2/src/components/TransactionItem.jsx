export default function TransactionItem({ transaction}) {
  return (
    <tr>
      <td>
        <input type="checkbox" />
      </td>
      <td>{transaction.id}</td>
      <td>{transaction.khachHang}</td>
      <td>{transaction.nhanVien}</td>
      <td>{transaction.soTien}</td>
      <td>{transaction.ngayMua}</td>
      <td>
        {/* View */}
          
        <div className="d-flex">
            <button className="btn btn-primary btn-sm me-2" >
              <i className="material-icons" title="View">&#xE8F4;</i>
            </button>

            <button className="btn btn-warning btn-sm me-2">
              <i className="material-icons" title="Edit">&#xE254;</i>
            </button>

            <button className="btn btn-danger btn-sm">
              <i className="material-icons" title="Delete">&#xE872;</i>
            </button>
        </div>
      </td>
    </tr>
  );
}
