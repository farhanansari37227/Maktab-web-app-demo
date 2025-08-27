import React from 'react'
import { useMaktab, LEVELS } from '../store'

export default function Settings(){
  const { resetAll } = useMaktab()
  return (
    <div className=\"card p-4 space-y-4\">
      <h2 className=\"h1\">سیٹنگز</h2>
      <section>
        <h3 className=\"font-bold mb-2 text-islamic-gold\">Gamification Levels</h3>
        <ul className=\"list-disc pr-6\">
          {LEVELS.map(([en,ur])=>(<li key={en} className=\"opacity-90\">{en} — {ur}</li>))}
        </ul>
      </section>
      <button className=\"btn\" onClick={resetAll}>تمام مقامی ڈیٹا صاف کریں</button>
      <p className=\"text-xs opacity-60\">ڈیٹا LocalStorage میں آف لائن محفوظ رہتا ہے۔</p>
    </div>
  )
}