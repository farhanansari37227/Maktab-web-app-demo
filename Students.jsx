import React, { useState } from 'react'
import { useMaktab } from '../store'

export default function Students(){
  const { students, addStudent, updateStudent, removeStudent, markAttendance, addPoints } = useMaktab()
  const [form, setForm] = useState({ name:'', parent1:'', parent2:'', address:'', age:'' })
  const today = new Date().toISOString().slice(0,10)

  const submit = (e)=>{
    e.preventDefault()
    if(!form.parent1 || !form.parent2){ alert('والدین کے دو نمبرز لازمی ہیں'); return }
    addStudent({ name: form.name, parentContact1: form.parent1, parentContact2: form.parent2, address: form.address, age: Number(form.age||0), enrollmentDate: today })
    setForm({ name:'', parent1:'', parent2:'', address:'', age:'' })
  }

  return (
    <div className=\"grid md:grid-cols-2 gap-4\">
      <div className=\"card p-4\">
        <h2 className=\"h1 mb-3\">نیا طالب علم</h2>
        <form onSubmit={submit} className=\"space-y-2\">
          <input required className=\"w-full bg-black/30 border rounded p-2\" placeholder=\"نام\" value={form.name} onChange={e=>setForm({...form, name:e.target.value})}/>
          <div className=\"grid grid-cols-2 gap-2\">
            <input required className=\"bg-black/30 border rounded p-2\" placeholder=\"والد نمبر 1\" value={form.parent1} onChange={e=>setForm({...form, parent1:e.target.value})}/>
            <input required className=\"bg-black/30 border rounded p-2\" placeholder=\"والد نمبر 2\" value={form.parent2} onChange={e=>setForm({...form, parent2:e.target.value})}/>
          </div>
          <input className=\"w-full bg-black/30 border rounded p-2\" placeholder=\"پتہ\" value={form.address} onChange={e=>setForm({...form, address:e.target.value})}/>
          <input className=\"w-full bg-black/30 border rounded p-2\" placeholder=\"عمر\" type=\"number\" value={form.age} onChange={e=>setForm({...form, age:e.target.value})}/>
          <button className=\"btn\">محفوظ کریں</button>
        </form>
      </div>

      <div className=\"card p-4\">
        <h2 className=\"h1 mb-3\">طلبہ کی فہرست (آج کی حاضری کے ساتھ)</h2>
        <table className=\"w-full text-sm\">
          <thead className=\"text-left opacity-60\">
            <tr><th>نام</th><th>حاضر؟</th><th>سبق سنایا؟</th><th>پوائنٹس</th><th></th></tr>
          </thead>
          <tbody>
            {students.map(s=>(
              <Row key={s.id} s={s} today={today} markAttendance={markAttendance} addPoints={addPoints} removeStudent={removeStudent}/>
            ))}
            {students.length===0 && <tr><td colSpan=\"5\" className=\"py-4 opacity-70\">کوئی طالب علم شامل نہیں۔</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function Row({s, today, markAttendance, addPoints, removeStudent}){
  const [present, setPresent] = useState(false)
  const [lesson, setLesson] = useState(false)
  const [pts, setPts] = useState(0)

  const save = ()=>{
    markAttendance(today, s.id, { present, lesson })
    if(pts>0) addPoints(s.id, Number(pts))
    setPts(0)
  }

  return (
    <tr className=\"border-b border-white/10\">
      <td className=\"py-2\">{s.name}</td>
      <td>
        <input type=\"checkbox\" checked={present} onChange={e=>setPresent(e.target.checked)} />
      </td>
      <td>
        <input type=\"checkbox\" checked={lesson} onChange={e=>setLesson(e.target.checked)} />
      </td>
      <td>
        <input className=\"w-20 bg-black/30 border rounded px-2\" type=\"number\" placeholder=\"+pts\" value={pts} onChange={e=>setPts(e.target.value)} />
      </td>
      <td className=\"text-right\">
        <button className=\"btn mr-2\" onClick={save}>سیو</button>
        <button className=\"btn\" onClick={()=>removeStudent(s.id)}>حذف</button>
      </td>
    </tr>
  )
}