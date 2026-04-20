import { useData } from '../../data/DataContext';
import CalendarView from '../../components/CalendarView';

export default function ParentSchedule() {
  const { schedules, personnel } = useData();

  return (
    <div className="card">
      <h3 className="card-title"><i className="fa-solid fa-calendar-alt"></i> ปฏิทินตารางครูดูแลเด็ก</h3>
      <p style={{fontSize: '14px', color: 'var(--text-light)', marginBottom: '10px'}}>
        ตรวจสอบว่าคุณครูท่านใดปฏิบัติงานในวันไหนบ้าง
      </p>
      <CalendarView schedules={schedules} personnel={personnel} />
    </div>
  )
}
