import { useData } from '../../data/DataContext';

export default function AdminReports() {
  const { payments, attendances } = useData();

  const confirmedPayments = payments.filter(p => p.status !== 'รอตรวจสอบ');
  const totalIncome = confirmedPayments.reduce((sum, p) => sum + Number(p.amount || 0), 0);
  const pendingCount = payments.filter(p => p.status === 'รอตรวจสอบ').length;

  const totalCheckins = attendances.filter(a => a.type === 'in').length;

  return (
    <div className="card">
      <h3 className="card-title">รายงานสรุป</h3>
      
      <div style={{background:'#dcfce7', padding:'20px', borderRadius:'10px', marginTop:'15px', textAlign:'center'}}>
          <h4 style={{color:'#166534', fontSize:'18px'}}>ยอดรับชำระรวมทั้งหมด (ยืนยันแล้ว)</h4>
          <p style={{fontSize:'32px', color:'#15803d', fontWeight:'bold'}}>{totalIncome.toLocaleString()} ฿</p>
          {pendingCount > 0 && <p style={{color:'#b91c1c', marginTop:'10px', fontSize:'14px'}}>* มีรายการรอตรวจสอบจากผู้ปกครอง {pendingCount} รายการ</p>}
      </div>

      <div style={{background:'#e0f2fe', padding:'20px', borderRadius:'10px', marginTop:'15px', textAlign:'center'}}>
          <h4 style={{color:'#075985', fontSize:'18px'}}>จำนวนครั้งการเข้าใช้บริการ (เช็คอิน)</h4>
          <p style={{fontSize:'32px', color:'#0369a1', fontWeight:'bold'}}>{totalCheckins} ครั้ง</p>
      </div>

    </div>
  )
}
