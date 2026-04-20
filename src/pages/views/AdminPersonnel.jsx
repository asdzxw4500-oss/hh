import { useState } from 'react';
import { useData } from '../../data/DataContext';

export default function AdminPersonnel() {
  const { personnel, setPersonnel } = useData();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('staff');

  const add = () => {
    if(!name) return;
    setPersonnel([...personnel, { id: 'staff' + Date.now(), name, phone, role }]);
    setName(''); setPhone('');
  };
  const remove = (id) => setPersonnel(personnel.filter(p => p.id !== id));

  return (
    <div className="card">
      <h3 className="card-title">จัดการบุคลากร</h3>
      <div className="form-group">
         <input className="form-control" placeholder="ชื่อ-สกุล" value={name} onChange={e=>setName(e.target.value)} />
         <input className="form-control" style={{marginTop:'10px'}} placeholder="เบอร์โทรศัพท์" value={phone} onChange={e=>setPhone(e.target.value)} />
         <select className="form-control" style={{marginTop:'10px'}} value={role} onChange={e=>setRole(e.target.value)}>
             <option value="staff">ครูพี่เลี้ยง</option>
             <option value="admin">ผู้ดูแลระบบ</option>
         </select>
         <button className="btn btn-primary" style={{marginTop:'10px', width:'100%', padding: '10px'}} onClick={add}>บันทึก</button>
      </div>
      <hr style={{margin:'20px 0'}}/>
      {personnel.map(p => (
         <div key={p.id} className="list-item">
            <div className="list-item-info">
               <h4>{p.name}</h4>
               <p>{p.role === 'admin' ? 'ผู้ดูแลระบบ' : 'ครูพี่เลี้ยง'} | {p.phone}</p>
            </div>
            <button className="btn btn-danger" style={{padding: '10px'}} onClick={()=>remove(p.id)}><i className="fa-solid fa-trash"></i></button>
         </div>
      ))}
    </div>
  )
}
