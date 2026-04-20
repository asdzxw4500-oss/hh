import { useState, useEffect } from 'react';
import { useData } from '../../data/DataContext';

export default function AdminParents() {
  const { parents, setParents } = useData();
  const [selectedId, setSelectedId] = useState('');
  
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [authorized, setAuthorized] = useState('');

  // Update form when a parent is selected from dropdown
  useEffect(() => {
    if (selectedId === 'new' || !selectedId) {
      setName('');
      setPhone('');
      setAuthorized('');
    } else {
      const p = parents.find(x => String(x.id) === String(selectedId));
      if (p) {
        setName(p.name);
        setPhone(p.phone || '');
        setAuthorized(p.authorized || '');
      }
    }
  }, [selectedId, parents]);

  const save = () => {
    if(!name) return alert('กรุณากรอกชื่อ');
    
    if (selectedId && selectedId !== 'new') {
        // Update existing parent
        setParents(parents.map(p => String(p.id) === String(selectedId) ? { ...p, name, phone, authorized } : p));
        alert('อัปเดตข้อมูลผู้ปกครองเรียบร้อย');
    } else {
        // Add new parent
        setParents([...parents, { id: 'p' + Date.now(), name, phone, authorized }]);
        alert('เพิ่มผู้ปกครองใหม่เรียบร้อย');
    }
    setSelectedId('');
  };

  const remove = (id) => {
      if(window.confirm('ต้องการลบข้อมูลผู้ปกครองนี้ใช่หรือไม่?')) {
          setParents(parents.filter(p => p.id !== id));
      }
  };

  return (
    <div className="card">
      <h3 className="card-title">จัดการผู้ปกครอง</h3>
      <div className="form-group">
         <label style={{fontWeight: 'bold', fontSize: '14px'}}>เลือกผู้ปกครองเพื่อแก้ไข / เพิ่มข้อมูลผู้มารับแทน</label>
         <select className="form-control" style={{marginTop: '5px', borderColor: 'var(--primary-color)'}} value={selectedId} onChange={e=>setSelectedId(e.target.value)}>
             <option value="">-- เลือกเพื่อแก้ไขข้อมูล --</option>
             <option value="new">+ เพิ่มผู้ปกครองใหม่</option>
             {parents.map(p => <option key={p.id} value={p.id}>{p.name} {p.phone ? `(${p.phone})` : ''}</option>)}
         </select>
         
         <div style={{marginTop: '15px', padding: '15px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px'}}>
             <label style={{fontSize: '14px', fontWeight: 'bold', color: 'var(--primary-dark)'}}>
                 {selectedId === 'new' || !selectedId ? 'กรอกข้อมูลผู้ปกครองใหม่' : 'แก้ไขข้อมูลผู้ปกครอง'}
             </label>
             <input className="form-control" style={{marginTop:'10px'}} placeholder="ชื่อ-สกุล ผู้ปกครอง" value={name} onChange={e=>setName(e.target.value)} />
             <input className="form-control" style={{marginTop:'10px'}} placeholder="เบอร์โทรศัพท์" value={phone} onChange={e=>setPhone(e.target.value)} />
             <input className="form-control" style={{marginTop:'10px'}} placeholder="ผู้มีสิทธิ์รับเด็ก (เช่น คุณยาย)" value={authorized} onChange={e=>setAuthorized(e.target.value)} />
             <button className="btn btn-primary" style={{marginTop:'15px', width:'100%', padding: '10px'}} onClick={save}>
                 <i className="fa-solid fa-save"></i> บันทึกข้อมูล
             </button>
         </div>
      </div>
      <hr style={{margin:'20px 0'}}/>
      <h4>รายชื่อผู้ปกครองในระบบ</h4>
      {parents.map(p => (
         <div key={p.id} className="list-item">
            <div className="list-item-info">
               <h4 style={{color: 'var(--primary-dark)'}}>{p.name}</h4>
               <p>{p.phone || 'ไม่มีเบอร์'} | <span style={{color: '#b91c1c'}}>รับแทน: {p.authorized || '-'}</span></p>
            </div>
            <button className="btn btn-danger" style={{padding: '10px'}} onClick={()=>remove(p.id)}><i className="fa-solid fa-trash"></i></button>
         </div>
      ))}
    </div>
  )
}
