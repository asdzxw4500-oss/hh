import { useState } from 'react';
import { useData } from '../../data/DataContext';

export default function AdminSettings() {
  const { sheetsUrl, setSheetsUrl, isSyncing } = useData();
  const [url, setUrl] = useState(sheetsUrl || '');

  const save = () => {
    if (url && !url.startsWith('https://script.google.com/')) {
        return alert('URL ไม่ถูกต้อง ต้องขึ้นต้นด้วย https://script.google.com/...');
    }
    setSheetsUrl(url);
    if(url) {
       alert('บันทึกการตั้งค่าแล้ว ระบบจะทำการเชื่อมต่อกับ Google Sheets อัตโนมัติ');
    } else {
       alert('ยกเลิกการเชื่อมต่อ Google Sheets แล้ว (เปลี่ยนกลับมาใช้ LocalStorage)');
    }
  };

  return (
    <div className="card">
      <h3 className="card-title"><i className="fa-solid fa-cloud"></i> เชื่อมต่อ Google Sheets</h3>
      <p style={{fontSize:'14px', color:'var(--text-light)', marginBottom:'10px'}}>
        นำ URL Web App ที่ได้จากการ Deploy Google Apps Script มาวางที่นี่ เพื่อให้ระบบเริ่มซิงค์ข้อมูลกับไฟล์ Sheet ของคุณ
      </p>
      <div className="form-group">
         <input className="form-control" placeholder="https://script.google.com/macros/s/.../exec" value={url} onChange={e=>setUrl(e.target.value)} />
         <button className="btn btn-primary" style={{marginTop:'10px', width:'100%', padding: '10px'}} onClick={save}>
             {isSyncing ? <><i className="fa-solid fa-spinner fa-spin"></i> กำลังโหลดข้อมูล...</> : 'บันทึก URL'}
         </button>
         {sheetsUrl && !isSyncing && <p style={{color: '#15803d', marginTop: '10px', fontSize: '14px', textAlign:'center'}}><i className="fa-solid fa-check-circle"></i> เชื่อมต่อสำเร็จ</p>}
      </div>
    </div>
  )
}
