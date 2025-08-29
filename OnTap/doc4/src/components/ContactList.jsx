import ContactItem from './ContactItem';
import { useNavigate } from 'react-router-dom';
import '../App.css';

export default function ContactList({contacts}) {
 
  return (
    <div className="table-container">
      <h2>Danh Sách Liên Hệ</h2>
      <input type="text" placeholder="Tìm kiếm liên hệ..." className="search-input"/>
      <table className="table table-bordered table-striped">
        <tbody id="ContactsTable">
          {contacts.map((ct, name) => (
            <ContactItem
             key={ct.name}
              ct={ct}
              index={name}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
};