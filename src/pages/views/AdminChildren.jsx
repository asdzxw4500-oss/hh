import { useData } from '../../data/DataContext';

export default function AdminChildren() {
  const { childrenList, setChildrenList, parents } = useData();

  const remove = (id) => setChildrenList(childrenList.filter(c => c.id !== id));

  return (
    <div className="card">
      <h3 className="card-title">จัดการข้อมูลเด็ก</h3>
      <p style={{color: 'var(--text-light)', fontSize: '14px', marginBottom: '15px'}}>* ข้อมูลบุตรหลานจะถูกเพิ่มโดยผู้ปกครองโดยตรงผ่านหน้าจอของผู้ปกครอง</p>
      
      {childrenList.length === 0 && <p style={{textAlign:'center', color:'var(--text-light)'}}>ยังไม่มีข้อมูล</p>}
      
      {childrenList.map(c => {
         const parent = parents.find(p => p.id === c.parentId);
         return (
         <div key={c.id} className="list-item">
            <div className="list-item-info">
               <h4>{c.name}</h4>
               <p>ผู้ปกครอง: {parent ? parent.name : 'ไม่พบ'} | แพ้: {c.allergies || 'ไม่มี'}</p>
            </div>
            <button className="btn btn-danger" style={{padding: '10px'}} onClick={()=>remove(c.id)}><i className="fa-solid fa-trash"></i></button>
         </div>
      )})}
    </div>
  )
}
