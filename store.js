import { create } from 'zustand'

const persist = (key, initial) => {
  const saved = localStorage.getItem(key)
  return saved ? JSON.parse(saved) : initial
}

export const useMaktab = create((set, get) => ({
  students: persist('students', []),
  attendance: persist('attendance', {}),
  fees: persist('fees', {}),
  points: persist('points', {}),

  addStudent: (st) => set(s => {
    const newList = [...s.students, { id: crypto.randomUUID(), ...st }]
    localStorage.setItem('students', JSON.stringify(newList))
    return { students: newList }
  }),
  updateStudent: (id, patch) => set(s => {
    const newList = s.students.map(x => x.id===id? {...x, ...patch}:x)
    localStorage.setItem('students', JSON.stringify(newList))
    return { students: newList }
  }),
  removeStudent: (id) => set(s => {
    const newList = s.students.filter(x=>x.id!==id)
    localStorage.setItem('students', JSON.stringify(newList))
    return { students: newList }
  }),

  markAttendance: (date, id, data) => set(s => {
    const day = { ...(s.attendance[date]||{}), [id]: { ...(s.attendance[date]?.[id]||{}), ...data } }
    const att = { ...s.attendance, [date]: day }
    localStorage.setItem('attendance', JSON.stringify(att))
    return { attendance: att }
  }),

  setFee: (studentId, rec) => set(s=>{
    const arr = [...(s.fees[studentId]||[])]
    arr.push(rec)
    const nf = { ...s.fees, [studentId]: arr }
    localStorage.setItem('fees', JSON.stringify(nf))
    return { fees: nf }
  }),

  addPoints: (studentId, pts) => set(s=>{
    const cur = s.points[studentId] || { points: 0, level: 'Beginner' }
    const total = cur.points + pts
    const level = levelFromPoints(total)
    const np = { ...s.points, [studentId]: { points: total, level } }
    localStorage.setItem('points', JSON.stringify(np))
    return { points: np }
  }),

  resetAll: () => {
    localStorage.removeItem('students')
    localStorage.removeItem('attendance')
    localStorage.removeItem('fees')
    localStorage.removeItem('points')
    set({ students: [], attendance: {}, fees: {}, points: {} })
  }
}))

export const LEVELS = [
  ['Beginner','مبتدی'],
  ['Silver','فضی'],
  ['Gold','ذہبی'],
  ['Platinum','پلاٹینم'],
  ['Qari','قاری'],
  ['Hafiz','حافظ'],
  ['Scholar','عالم'],
  ['Mentor','مربی'],
  ['Diamond','ہیرا'],
  ['Conqueror | سید الطلاب','Conqueror | سید الطلاب']
]

export function levelFromPoints(pts){
  if (pts >= 900) return 'Conqueror | سید الطلاب'
  if (pts >= 750) return 'Diamond'
  if (pts >= 600) return 'Mentor'
  if (pts >= 500) return 'Scholar'
  if (pts >= 400) return 'Hafiz'
  if (pts >= 300) return 'Qari'
  if (pts >= 200) return 'Platinum'
  if (pts >= 120) return 'Gold'
  if (pts >= 60) return 'Silver'
  return 'Beginner'
}