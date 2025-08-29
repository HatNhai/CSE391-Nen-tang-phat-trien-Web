import '../App.css';
export default function PickleballItem({ pickleball }) {
  return (
    <tr>
      <td>{pickleball.id}</td>
      <td>{pickleball.name}</td>
      <td>{pickleball.category}</td>
      <td>{pickleball.price}</td>
      <td>{pickleball.tonKho}</td>
      <td>{pickleball.description}</td>
      <td>
        <div className="d-flex">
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
