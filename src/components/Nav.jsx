import { useEffect, useRef, useState } from 'react'
import { nav } from '../data/content'
import { useActiveSection } from '../hooks'
import './Nav.css'

const ids = nav.map(item=>item.id)
const num = n=>String(n).padStart(2,'0')
export default function Nav(){
 const active=useActiveSection(ids)
 const [open,toggle]=useState(false)
 const root=useRef(null)
 useEffect(()=>{
   const update=()=>root.current.style.setProperty('--read',scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))
   const outside=e=>{if(!root.current.contains(e.target)||e.key==='Escape') toggle(false)}
   update()
   window.addEventListener('scroll',update)
   window.addEventListener('pointerdown',outside)
   window.addEventListener('keydown',outside)
   return ()=>{
     window.removeEventListener('scroll',update)
     window.removeEventListener('pointerdown',outside)
     window.removeEventListener('keydown',outside)
   }
 },[])
 return <header ref={root} className="tuner">
 {active==='hero'&&!open&&<a href="#profile" data-skip="">跳过开场 ↓</a>}
 <button aria-label="频道菜单" aria-expanded={open} onClick={()=>toggle(!open)}><span key={active} className="tuned">CH {num(ids.indexOf(active)+1)}</span> / 06　{open?'×':'☰'}</button>
 {open&&<nav onClick={()=>toggle(false)}><strong>HE MU CHANNEL.</strong>
 {nav.map(({id,label},i)=><a key={id} aria-current={active===id?'location':undefined} href={'#'+id}><small>{num(i+1)}</small>{label}</a>)}
 <a href="./hemu.pdf?v=20261214" download="何霂-北师珠-28届研二-可实习6个月-随时到岗.pdf">↓ 下载简历</a></nav>}
 </header>
}
