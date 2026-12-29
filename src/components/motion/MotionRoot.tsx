"use client"
import {usePathname} from 'next/navigation'
import {useEffect} from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'

export default function MotionRoot(){
 const path=usePathname()
 useEffect(()=>{
 gsap.registerPlugin(ScrollTrigger)
 const media=gsap.matchMedia()
 media.add('(prefers-reduced-motion: no-preference)',()=>{
 const scroll=new Lenis({anchors:true,lerp:.13,syncTouch:false})
 const tick=(seconds:number)=>scroll.raf(seconds*1000)
 scroll.on('scroll', ScrollTrigger.update)
 gsap.ticker.add(tick)
 for(const section of document.querySelectorAll('[data-reveal]')){
 gsap.from(section,{y:26,opacity:0.25,ease:'power2.out',duration:.75,scrollTrigger:{trigger:section,start:'top 96%',once:true}})
 }
 gsap.fromTo('main',{opacity:.72},{opacity:1,duration:.32})
 for (const art of document.querySelectorAll('[data-pan]')){
 gsap.fromTo(art,{scale:1.04,yPercent:2},{scale:1,yPercent:0,scrollTrigger:{trigger:art,scrub:1}})
 }
 return ()=>{gsap.ticker.remove(tick);scroll.destroy()}
 })
 return ()=>media.revert()
 },[path])
 return null
}
