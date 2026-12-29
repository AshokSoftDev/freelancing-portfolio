"use client"
import {useMemo,useRef} from 'react'
import {Canvas,useFrame} from '@react-three/fiber'
import {Sparkles} from '@react-three/drei'
import {MathUtils,type Mesh} from 'three'
import {createRibbon,vertexShader,fragmentShader} from './sculpture'

function Sculpture(){
 const mesh=useRef<Mesh>(null)
 const geometry=useMemo(createRibbon,[])
 const elapsed=useRef(0)
 useFrame(({camera,pointer},delta)=>{
 const dt=Math.min(delta,.06)
 const t=elapsed.current+=dt
 mesh.current.rotation.set(-.26+.18*Math.sin(.32*t),.25+.22*Math.sin(.26*t),-.48+t*.069)
 mesh.current.position.y=.1+.095*Math.sin(.83*t)
 camera.position.x=MathUtils.damp(camera.position.x,pointer.x*.7+Math.sin(t*.36)*.3,3,dt)
 camera.position.y=MathUtils.damp(camera.position.y,pointer.y*.6,3,dt)
 camera.position.z=12-.45*Math.sin(t*.31)
 camera.lookAt(0,0,0)
 })
 return <><mesh ref={mesh} geometry={geometry}><shaderMaterial vertexShader={vertexShader} fragmentShader={fragmentShader}/></mesh><Sparkles count={110} scale={8} size={2.6} speed={.28} color="#7cafff"/></>
}
export default function RibbonCanvas({moving,onFail}:{moving:boolean;onFail:()=>void}){
 return <Canvas dpr={[1,1.65]} camera={{fov:38,position:[0,0,12]}} gl={{antialias:true,alpha:true}} frameloop={moving?'always':'never'} onCreated={({gl})=>{gl.domElement.addEventListener('webglcontextlost',onFail,{once:true})}}>
 <Sculpture/>
 </Canvas>
}
