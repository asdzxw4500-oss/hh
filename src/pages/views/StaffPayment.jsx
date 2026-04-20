import { useState } from 'react';
import { useData } from '../../data/DataContext';

export default function StaffPayment() {
  const { childrenList, payments, setPayments, rates } = useData();
  const [childId, setChildId] = useState('');
  const [type, setType] = useState('monthly');
  const [viewSlip, setViewSlip] = useState(null); // State for slip modal
  const [confirmId, setConfirmId] = useState(null); // State for confirm modal

  const amount = type === 'monthly' ? rates.monthly : rates.activity;

  const add = () => {
    if(!childId) return alert('กรุณาเลือกเด็ก');
    const now = new Date();
    const timeStr = now.toLocaleDateString('th-TH') + ' ' + now.toLocaleTimeString('th-TH');
    setPayments([...payments, { id: 'pay' + Date.now(), childId, amount, type, time: timeStr, status: 'ยืนยันแล้ว' }]);
    alert('บันทึกรับชำระเงินสำเร็จ และออกใบเสร็จเรียบร้อย');
  };

  const confirmPaymentAction = () => {
    if(!confirmId) return;
    setPayments(payments.map(p => p.id === confirmId ? { ...p, status: 'ยืนยันแล้ว' } : p));
    setConfirmId(null);
    alert('✅ ยืนยันยอดเงินสำเร็จ!\nระบบได้ส่งแจ้งเตือนการรับชำระเงินไปยังแอปพลิเคชันของผู้ปกครองเรียบร้อยแล้ว (จำลอง)');
  };

  const pendingPayments = payments.filter(p => p.status === 'รอตรวจสอบ');

  return (
    <div className="card">
      <h3 className="card-title">รับชำระเงิน</h3>
      <div className="form-group">
         <select className="form-control" value={childId} onChange={e=>setChildId(e.target.value)}>
             <option value="">-- เลือกเด็ก --</option>
             {childrenList.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
         </select>
         <select className="form-control" style={{marginTop:'10px'}} value={type} onChange={e=>setType(e.target.value)}>
             <option value="monthly">ค่าบริการรายเดือน ({rates.monthly} ฿)</option>
             <option value="activity">ค่ากิจกรรมพิเศษ ({rates.activity} ฿)</option>
         </select>
         <div style={{background:'#f8fafc', padding:'15px', marginTop:'10px', textAlign:'center', border:'1px solid #e2e8f0', borderRadius:'8px'}}>
             <span style={{fontSize:'16px'}}>ยอดที่ต้องชำระ:</span>
             <h2 style={{color:'var(--primary-dark)'}}>{amount.toLocaleString()} บาท</h2>
         </div>
         <button className="btn btn-secondary" style={{marginTop:'15px', width:'100%', padding: '10px'}} onClick={add}>รับชำระเงิน & ออกใบเสร็จ</button>
      </div>

      {pendingPayments.length > 0 && (
        <>
          <hr style={{margin:'20px 0'}}/>
          <h4 style={{color:'#b91c1c'}}><i className="fa-solid fa-bell"></i> รายการรอตรวจสอบสลิป ({pendingPayments.length})</h4>
          {pendingPayments.map(p => {
             const c = childrenList.find(x => x.id === p.childId);
             return (
               <div key={p.id} className="list-item" style={{background:'#fef2f2', borderColor:'#fca5a5', display: 'flex', flexWrap: 'wrap', gap: '10px'}}>
                 <div className="list-item-info" style={{flex: '1 1 100%'}}>
                   <h4 style={{color:'#991b1b'}}>{c ? c.name : 'ไม่พบ'} - {p.amount.toLocaleString()} ฿</h4>
                   <p>{p.time}</p>
                   {p.slipAttached && p.slipAttached.startsWith('data:image') ? (
                      <button className="btn" style={{background:'#fde047', color:'#854d0e', padding:'5px 10px', fontSize:'12px', marginTop:'5px'}} onClick={()=>setViewSlip(p.slipAttached)}>
                         <i className="fa-solid fa-image"></i> กดดูสลิป
                      </button>
                   ) : p.slipAttached && (
                      <p style={{fontSize:'12px'}}>ชื่อไฟล์สลิป: {p.slipAttached}</p>
                   )}
                 </div>
                 <button className="btn btn-primary" style={{padding: '8px 15px', fontSize: '14px', width: '100%'}} onClick={() => setConfirmId(p.id)}>
                   <i className="fa-solid fa-check-circle"></i> ยืนยันยอดเงินว่าถูกต้อง
                 </button>
               </div>
             )
          })}
        </>
      )}

      <hr style={{margin:'20px 0'}}/>
      <h4>ประวัติล่าสุด</h4>
      {payments.filter(p => p.status !== 'รอตรวจสอบ').slice(-5).reverse().map(p => {
         const c = childrenList.find(x => x.id === p.childId);
         return (
         <div key={p.id} className="list-item">
            <div className="list-item-info">
               <h4>{c ? c.name : 'ไม่พบ'} ({p.type === 'monthly' ? 'รายเดือน' : 'กิจกรรม'}) {p.status === 'ยืนยันแล้ว' && <span style={{fontSize:'12px', background:'#dcfce7', color:'#166534', padding:'2px 5px', borderRadius:'4px'}}>ยืนยันแล้ว</span>}</h4>
               <p>{p.time} | {p.amount.toLocaleString()} ฿</p>
               {p.slipAttached && p.slipAttached.startsWith('data:image') && (
                  <p style={{fontSize:'12px', color:'var(--primary-color)', cursor:'pointer', marginTop:'5px'}} onClick={()=>setViewSlip(p.slipAttached)}><i className="fa-solid fa-image"></i> ดูสลิป</p>
               )}
            </div>
         </div>
      )})}

      {viewSlip && (
         <div style={{position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.8)', zIndex: 9999, display: 'flex', justifyContent: 'center', alignItems: 'center'}} onClick={() => setViewSlip(null)}>
            <div style={{position: 'relative'}}>
                <button style={{position: 'absolute', top: '-40px', right: '0', background: 'none', border: 'none', color: 'white', fontSize: '24px', cursor: 'pointer'}} onClick={() => setViewSlip(null)}><i className="fa-solid fa-times"></i></button>
                <img src={viewSlip} style={{maxWidth: '90vw', maxHeight: '80vh', borderRadius: '8px'}} alt="Slip Preview" />
            </div>
         </div>
      )}

      {/* Modal for Confirmation */}
      {confirmId && (
         <div style={{position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.5)', zIndex: 9999, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
            <div className="card" style={{width: '90%', maxWidth: '400px', textAlign: 'center', margin: 0}}>
                <i className="fa-solid fa-circle-check" style={{fontSize: '48px', color: '#16a34a', marginBottom: '15px'}}></i>
                <h3 style={{color: '#166534', marginBottom: '10px'}}>ยืนยันยอดเงิน</h3>
                <p style={{color: 'var(--text-light)', marginBottom: '20px'}}>
                   คุณต้องการยืนยันว่าตรวจสอบสลิปยอดเงินนี้เรียบร้อยแล้วใช่หรือไม่? <br/>
                   <small style={{color: '#b91c1c'}}>(ระบบจะส่งการแจ้งเตือนไปยังผู้ปกครองทันที)</small>
                </p>
                <div style={{display: 'flex', gap: '10px'}}>
                    <button className="btn btn-secondary" style={{flex: 1, background: '#f1f5f9', color: '#475569'}} onClick={() => setConfirmId(null)}>ยกเลิก</button>
                    <button className="btn btn-primary" style={{flex: 1, background: '#16a34a'}} onClick={confirmPaymentAction}>ยืนยัน และแจ้งเตือน</button>
                </div>
            </div>
         </div>
      )}
    </div>
  )
}
