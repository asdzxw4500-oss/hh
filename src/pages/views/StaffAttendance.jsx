import { useState } from 'react';
import { useData } from '../../data/DataContext';

export default function StaffAttendance() {
  const { childrenList, attendances, setAttendances } = useData();
  const [childId, setChildId] = useState('');
  const [person, setPerson] = useState('');
  const [type, setType] = useState('in');

  const add = () => {
    if(!childId || !person) return alert('กรุณาเลือกเด็กและชื่อผู้มาส่ง/รับ');
    const now = new Date();
    const timeStr = now.toLocaleDateString('th-TH') + ' ' + now.toLocaleTimeString('th-TH');
    setAttendances([...attendances, { id: 'att' + Date.now(), childId, pickupPerson: person, type, time: timeStr, staffName: 'คุณครู' }]);
    setPerson('');
    alert('บันทึกสำเร็จ');
  };

  return (
    <div className="card">
      <h3 className="card-title">บันทึกรับ-ส่งเด็ก</h3>
      <div className="form-group">
         <select className="form-control" value={childId} onChange={e=>setChildId(e.target.value)}>
             <option value="">-- เลือกเด็ก --</option>
             {childrenList.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
         </select>
         <input className="form-control" style={{marginTop:'10px'}} placeholder="ชื่อผู้มาส่ง/รับ" value={person} onChange={e=>setPerson(e.target.value)} />
         <div style={{display:'flex', gap:'10px', marginTop:'10px'}}>
             <button className={`btn ${type==='in'?'btn-primary':'btn-secondary'}`} style={{flex:1, padding:'10px'}} onClick={()=>setType('in')}>รับเข้า</button>
             <button className={`btn ${type==='out'?'btn-danger':'btn-secondary'}`} style={{flex:1, padding:'10px'}} onClick={()=>setType('out')}>ส่งกลับ</button>
         </div>
         <button className="btn btn-tertiary" style={{marginTop:'20px', width:'100%', padding: '10px'}} onClick={add}>บันทึกรายการ</button>
      </div>

      <hr style={{margin:'20px 0'}}/>
      <h4>ประวัติล่าสุด</h4>
      {attendances.slice(-5).reverse().map(a => {
         const c = childrenList.find(x => x.id === a.childId);
         return (
         <div key={a.id} className="list-item">
            <div className="list-item-info">
               <h4>{c ? c.name : 'ไม่พบ'} ({a.type === 'in' ? 'เข้า' : 'ออก'})</h4>
               <p>{a.time} | ผู้รับ/ส่ง: {a.pickupPerson}</p>
            </div>
         </div>
      )})}
    </div>
  )
}
