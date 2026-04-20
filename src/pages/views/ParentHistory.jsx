import { useData } from '../../data/DataContext';

export default function ParentHistory() {
  const { attendances, childrenList, currentUser } = useData();

  const myChildren = childrenList.filter(c => c.parentId && currentUser?.linkId && String(c.parentId) === String(currentUser.linkId));
  const myChildIds = myChildren.map(c => c.id);
  const myHistory = attendances.filter(a => myChildIds.includes(a.childId)).reverse();

  return (
    <div className="card">
      <h3 className="card-title">ประวัติการรับ-ส่งบุตรหลาน</h3>
      {myHistory.length === 0 ? <p>ยังไม่มีประวัติ</p> : null}
      {myHistory.map(a => {
         const c = myChildren.find(x => x.id === a.childId);
         return (
         <div key={a.id} className="list-item">
            <div className="list-item-info">
               <h4 style={{color: a.type === 'in' ? '#15803d' : '#b91c1c'}}>{c ? c.name : ''} ({a.type === 'in' ? 'เข้าศูนย์ฯ' : 'กลับบ้าน'})</h4>
               <p>{a.time} | ผู้รับ/ส่ง: {a.pickupPerson}</p>
            </div>
         </div>
      )})}
    </div>
  )
}
