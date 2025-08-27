import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { GraduationCap, Users, Settings, Home } from 'lucide-react'

export default function AppLayout(){
  return (
    <div className=\"min-h-screen bg-gradient-to-b from-islamic-green/20 to-black text-white\">
      <header className=\"sticky top-0 z-20 backdrop-blur bg-black/30 border-b border-islamic-gold/30\">
        <div className=\"max-w-5xl mx-auto px-4 py-3 flex items-center gap-3\">
          <img src=\"/logo-192.png\" className=\"w-8 h-8\" />
          <div>
            <h1 className=\"h1 leading-tight\">مکتب دار ارقم</h1>
            <p className=\"text-xs opacity-80\">Maktab Management (Offline-first)</p>
          </div>
        </div>
        <nav className=\"max-w-5xl mx-auto px-2 pb-2 flex gap-2\">
          <Tab to=\"/\" icon={<Home size={16}/>} label=\"ڈیش بورڈ\" />
          <Tab to=\"/students\" icon={<Users size={16}/>} label=\"طلبہ\" />
          <Tab to=\"/settings\" icon={<Settings size={16}/>} label=\"سیٹنگز\" />
        </nav>
      </header>
      <main className=\"max-w-5xl mx-auto p-4\">
        <Outlet/>
      </main>
      <footer className=\"text-center text-xs opacity-60 py-6\">© {new Date().getFullYear()} Maktab</footer>
    </div>
  )
}

function Tab({to, icon, label}){
  return (
    <NavLink to={to} end className={({isActive})=>
      \`btn \${isActive ? 'bg-white/10 text-islamic-gold border-islamic-gold' : ''}\`}>
      <span className=\"inline-flex items-center gap-2\">{icon}{label}</span>
    </NavLink>
  )
}