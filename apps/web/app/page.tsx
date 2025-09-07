'use client'
import {TextInput} from "@repo/ui/text-input"

export default function Home() {
  return (
    <div style={{
      height:'100vh',
      width:'100vw',
      background:'black',
      display:'flex',
      justifyContent:'center',
      justifyItems:'center'
    }}>
      <div
      style={{
        display:'flex',
        justifyContent:'center',
        flexDirection:'column',
        gap:'10px'
      }}
      >
      <TextInput
      onChange={(e)=>console.log(e)}
      placeholder="nice" />
      <button
      onChange={()=>alert("hello")}
      
      >join room</button>
      </div>
    </div>
  );
}
