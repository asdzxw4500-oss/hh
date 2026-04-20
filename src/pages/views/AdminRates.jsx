import { useState, useEffect } from 'react';
import { useData } from '../../data/DataContext';

export default function AdminRates() {
  const { rates, setRates } = useData();
  const [monthly, setMonthly] = useState('');
  const [activity, setActivity] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setMonthly(rates.monthly);
    setActivity(rates.activity);
  }, [rates]);

  const save = () => {
    setRates({ 
      monthly: Number(monthly) || 0, 
      activity: Number(activity) || 0 
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="card">
      <h3 className="card-title">กำหนดค่าบริการ</h3>
      <div className="form-group">
         <label>รายเดือน (บาท)</label>
         <input type="number" className="form-control" value={monthly} onChange={e=>setMonthly(e.target.value)} />
         <label style={{marginTop:'10px'}}>ค่ากิจกรรมพิเศษ (บาท)</label>
         <input type="number" className="form-control" value={activity} onChange={e=>setActivity(e.target.value)} />
         <button className="btn btn-primary" style={{marginTop:'20px', width:'100%', padding: '10px'}} onClick={save}>
           <i className="fa-solid fa-save"></i> บันทึกอัตราค่าบริการ
         </button>
         {saved && (
           <div style={{marginTop: '15px', padding: '10px', background: '#dcfce7', color: '#166534', borderRadius: '5px', textAlign: 'center'}}>
             <i className="fa-solid fa-circle-check"></i> บันทึกข้อมูลสำเร็จเรียบร้อย!
           </div>
         )}
      </div>
    </div>
  )
}
