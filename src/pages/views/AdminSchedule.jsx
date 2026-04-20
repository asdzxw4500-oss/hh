import { useState } from 'react';
import { useData } from '../../data/DataContext';
import CalendarView from '../../components/CalendarView';

export default function AdminSchedule() {
  const { schedules, setSchedules, personnel } = useData();
  const [staffId, setStaffId] = useState('');
  const [date, setDate] = useState('');
  const [shift, setShift] = useState('เช้า (07:00-12:00)');

  const staffList = personnel.filter(p => p.role === 'staff');

  const add = () => {
    if(!staffId || !date) return alert('กรุณาเลือกครูและวันที่');
    setSchedules([...schedules, { id: Date.now(), staffId: parseInt(staffId), date, shift }]);
    setDate('');
  };
  const remove = (id) => setSchedules(schedules.filter(s => s.id !== id));

  return (
    <div className="card">
      <h3 className="card-title">จัดตารางงาน</h3>
      <div className="form-group">
         <select className="form-control" value={staffId} onChange={e=>setStaffId(e.target.value)}>
             <option value="">-- เลือกครูพี่เลี้ยง --</option>
             {staffList.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
         </select>
         <input type="date" className="form-control" style={{marginTop:'10px'}} value={date} onChange={e=>setDate(e.target.value)} />
         <select className="form-control" style={{marginTop:'10px'}} value={shift} onChange={e=>setShift(e.target.value)}>
             <option value="เช้า (07:00-12:00)">เช้า (07:00-12:00)</option>
             <option value="บ่าย (12:00-18:00)">บ่าย (12:00-18:00)</option>
             <option value="เต็มวัน (07:00-18:00)">เต็มวัน (07:00-18:00)</option>
         </select>
         <button className="btn btn-primary" style={{marginTop:'10px', width:'100%', padding: '10px'}} onClick={add}>บันทึกตาราง</button>
      </div>
      
      <hr style={{margin:'20px 0'}}/>
      <h3 className="card-title">ปฏิทินตารางงาน</h3>
      <CalendarView schedules={schedules} personnel={personnel} />

      <hr style={{margin:'20px 0'}}/>
      <h4>รายการตารางงานที่จัดไว้</h4>
      {schedules.sort((a,b)=>new Date(a.date)-new Date(b.date)).map(s => {
         const st = personnel.find(p => p.id === s.staffId);
         return (
         <div key={s.id} className="list-item">
            <div className="list-item-info">
               <h4>{st ? st.name : 'ไม่พบ'}</h4>
               <p>{s.date} | {s.shift}</p>
            </div>
            <button className="btn btn-danger" style={{padding: '10px'}} onClick={()=>remove(s.id)}><i className="fa-solid fa-trash"></i></button>
         </div>
      )})}
    </div>
  )
}
