export default function ContactItem({ ct}) {
  return (
    <tr>
      <td colSpan="8">
        <div
          style={{
            border: '1px solid #ddd',
            borderRadius: '8px',
            padding: '15px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            background: '#fff'
          }}
        >
          <div>
            <h4 style={{ marginTop: 0 }}>{ct.name}</h4>
            <p><strong>SDT:</strong> {ct.phone}</p>
            <p><strong>Email:</strong> {ct.email}</p>
            <p><strong>Địa chỉ:</strong> {ct.address}</p>
            <p><strong>Công ty:</strong> {ct.company}</p>
            <p>
              <strong>Category:</strong>{' '}
              <span
                style={{
                  display: 'inline-block',
                  background: '#000',
                  color: '#fff',
                  padding: '2px 8px',
                  borderRadius: '10px',
                  fontSize: '0.85em'
                }}
              >
                {ct.category}
              </span>
            </p>
          </div>
          <div>
            <button style={{
                border: '1px solid #000',
                background: '#fff',
                padding: '5px 12px',
                marginBottom: '5px',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Sửa
            </button>
            <br />
            <button
              style={{
                border: '1px solid #f44336',
                background: '#fff',
                color: '#f44336',
                padding: '5px 12px',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              Xoá
            </button>
          </div>
        </div>
      </td>
    </tr>
  );
}
