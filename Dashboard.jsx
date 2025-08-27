import React from 'react'
import { useMaktab, LEVELS } from '../store'

export default function Dashboard(){
  const { students, attendance, points } = useMaktab()
  const today = new Date().toISOString().slice(0,10)
  const present = Object.values(attendance[today]||{}).filter(x=>x.present).length

  const top = [...students].sort((a,b)=>(points[b.id]?.points||0)-(points[a.id]?.points||0)).slice(0,5)

  return (
    <div className=\"grid md:grid-cols-3 gap-4\">
      <div className=\"card p-4\">
        <h2 className=\"h1 mb-2\">طلبہ</h2>
        <p>کل: {students.length}</p>
        <p>آج حاضر: {present}</p>
      </div>
      <div className=\"card p-4 md:col-span-2\">
        <h2 className=\"h1 mb-4\">ٹاپ پروگریس</h2>
        <div className=\"space-y-2\">
          {top.map(s=>{
            const p = points[s.id]||{points:0,level:'Beginner'}
            return <div key={s.id} className=\"flex justify-between border-b border-white/10 pb-1\">
              <span>{s.name}</span>
              <span className=\"text-islamic-gold\">{p.points} pts · {p.level}</span>
            </div>
          })}
          {top.length===0 && <p className=\"opacity-70\">ابھی کوئی ڈیٹا نہیں۔</p>}
        </div>
      </div>
    </div>
  )
}