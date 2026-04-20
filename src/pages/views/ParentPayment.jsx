import { useState } from 'react';
import { useData } from '../../data/DataContext';

export default function ParentPayment() {
  const { payments, setPayments, childrenList, rates, currentUser } = useData();
  const [file, setFile] = useState(null);
  const [viewSlip, setViewSlip] = useState(null);

  const myChildren = childrenList.filter(c => c.parentId && currentUser?.linkId && String(c.parentId) === String(currentUser.linkId));
  const myChildIds = myChildren.map(c => c.id);
  const myPayments = payments.filter(a => myChildIds.includes(a.childId)).reverse();

  const [selectedChildId, setSelectedChildId] = useState(myChildIds.length > 0 ? myChildIds[0] : '');

  const handleNotify = () => {
    if (!file) {
      alert('กรุณาแนบรูปสลิปโอนเงิน');
      return;
    }
    
    const finalChildId = selectedChildId || (myChildren.length > 0 ? myChildren[0].id : null);
    if (!finalChildId) return alert('ไม่พบข้อมูลบุตรหลาน');

    const now = new Date();
    const timeStr = now.toLocaleDateString('th-TH') + ' ' + now.toLocaleTimeString('th-TH');
    
    const processPayment = (base64Str) => {
        const newPayment = {
          id: 'pay' + Date.now(),
          childId: finalChildId,
          amount: rates?.monthly || 0,
          type: 'monthly',
          time: timeStr,
          slipAttached: base64Str, // Save as Base64 string
          status: 'รอตรวจสอบ'
        };
        setPayments([...payments, newPayment]);
        setFile(null);
        alert('ส่งหลักฐานการชำระเงินเรียบร้อยแล้ว รอคุณครูตรวจสอบครับ');
    };

    // Compress image to Base64 to fit in Google Sheets cell limit (50,000 chars)
    const reader = new FileReader();
    reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
            const canvas = document.createElement('canvas');
            const MAX_WIDTH = 300; // Small size for receipt readability but ultra small file size
            let width = img.width;
            let height = img.height;
            if (width > MAX_WIDTH) {
                height *= MAX_WIDTH / width;
                width = MAX_WIDTH;
            }
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, width, height);
            
            // Aggressive JPEG compression to keep it very small
            let base64Str = canvas.toDataURL('image/jpeg', 0.3);
            if (base64Str.length > 30000) {
               base64Str = canvas.toDataURL('image/jpeg', 0.15);
            }
            processPayment(base64Str);
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="card">
      <h3 className="card-title"><i className="fa-solid fa-file-invoice-dollar"></i> แจ้งชำระค่าบริการ</h3>
      
      <div style={{background: '#f8fafc', padding: '15px', borderRadius: '8px', border: '1px solid #e2e8f0', marginBottom: '20px'}}>
        <p style={{fontSize: '14px', color: 'var(--text-light)'}}>ยอดค่าบริการรายเดือน (ที่ต้องชำระ)</p>
        <h2 style={{color: 'var(--primary-dark)', margin: '10px 0'}}>{rates?.monthly?.toLocaleString()} บาท</h2>
        
        {myChildren.length === 0 ? (
           <div style={{color: '#b91c1c', background: '#fef2f2', padding: '10px', borderRadius: '5px', marginBottom: '10px', fontSize: '14px', border: '1px solid #fca5a5'}}>
              <i className="fa-solid fa-triangle-exclamation"></i> ไม่สามารถแจ้งชำระเงินได้ เนื่องจากไม่มีข้อมูลบุตรหลานของคุณในระบบ (กรุณาให้แอดมินเพิ่มข้อมูลเด็กก่อน)
           </div>
        ) : myChildren.length > 1 ? (
           <select className="form-control" style={{marginBottom: '10px'}} value={selectedChildId} onChange={e=>setSelectedChildId(e.target.value)}>
               {myChildren.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
           </select>
        ) : (
           <div style={{marginBottom: '10px', fontSize: '14px', fontWeight: 'bold', color: 'var(--primary-dark)'}}>
              <i className="fa-solid fa-child"></i> ชำระค่าบริการสำหรับ: {myChildren[0].name}
           </div>
        )}

        <div style={{marginTop: '10px'}}>
           <label style={{display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: 'bold'}}>แนบสลิปโอนเงิน (รูปภาพ):</label>
           <input type="file" accept="image/*" className="form-control" disabled={myChildren.length === 0} onChange={e => setFile(e.target.files[0])} />
        </div>
        <button className="btn btn-primary" disabled={myChildren.length === 0} style={{marginTop: '15px', width: '100%', padding: '10px', opacity: myChildren.length === 0 ? 0.5 : 1, cursor: myChildren.length === 0 ? 'not-allowed' : 'pointer'}} onClick={handleNotify}>
           <i className="fa-solid fa-paper-plane"></i> ส่งหลักฐานการโอนเงิน
        </button>
      </div>

      <hr style={{margin:'20px 0'}}/>
      
      <h3 className="card-title">ประวัติการชำระเงิน / ใบเสร็จ</h3>
      {myPayments.length === 0 ? <p>ยังไม่มีประวัติการชำระเงิน</p> : null}
      {myPayments.map(p => {
         const c = myChildren.find(x => x.id === p.childId);
         return (
         <div key={p.id} className="list-item">
            <div className="list-item-info">
               <h4>
                  ชำระแล้ว: {p.amount.toLocaleString()} ฿ 
                  {p.status && <span style={{marginLeft: '10px', fontSize:'12px', background: p.status === 'รอตรวจสอบ' ? '#fef08a' : '#dcfce7', color: p.status === 'รอตรวจสอบ' ? '#854d0e' : '#166534', padding:'2px 5px', borderRadius:'4px'}}>{p.status}</span>}
               </h4>
               <p>{p.time} | {c ? c.name : ''} ({p.type === 'monthly' ? 'รายเดือน' : 'กิจกรรม'})</p>
               {p.slipAttached && p.slipAttached.startsWith('data:image') ? (
                  <p style={{fontSize:'12px', color:'var(--primary-color)', cursor:'pointer', marginTop:'5px'}} onClick={()=>setViewSlip(p.slipAttached)}><i className="fa-solid fa-image"></i> กดเพื่อดูสลิปที่แนบ</p>
               ) : p.slipAttached && (
                  <p style={{fontSize:'12px', color:'var(--text-light)'}}><i className="fa-solid fa-image"></i> แนบสลิป: {p.slipAttached}</p>
               )}
            </div>
            {p.status === 'ยืนยันแล้ว' && <button className="btn btn-secondary" style={{padding:'5px 10px', fontSize:'14px'}} onClick={()=>alert('ดาวน์โหลดใบเสร็จ')}><i className="fa-solid fa-download"></i></button>}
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
    </div>
  )
}
