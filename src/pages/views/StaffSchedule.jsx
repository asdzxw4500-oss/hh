import { useData } from '../../data/DataContext';
import CalendarView from '../../components/CalendarView';

export default function StaffSchedule() {
  const { schedules, personnel } = useData();

  // ดูเฉพาะของตัวเอง (สมมติว่าเป็น ID 1) หรือดูทั้งหมดก็ได้
  // ในที่นี้ให้แสดงปฏิทินของทุกคนเพื่อให้เห็นภาพรวม แต่เน้นรายการของตัวเอง
  const mySchedules = schedules.filter(s => s.staffId === 1).sort((a,b)=>new Date(a.date)-new Date(b.date));

  return (
    <div className="card">
      <h3 className="card-title">ปฏิทินตารางงาน</h3>
      <CalendarView schedules={schedules} personnel={personnel} />

      <hr style={{margin:'20px 0'}}/>
      <h3 className="card-title">เวรปฏิบัติงานของคุณ</h3>
      {mySchedules.length === 0 ? <p>ยังไม่มีตารางงาน</p> : null}
      {mySchedules.map(s => (
         <div key={s.id} className="list-item">
            <div className="list-item-info">
               <h4>วันที่: {s.date}</h4>
               <p>กะการทำงาน: {s.shift}</p>
            </div>
         </div>
      ))}
    </div>
  )
}
