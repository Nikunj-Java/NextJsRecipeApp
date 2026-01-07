"use client"
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {

  const [email,setEmail]=useState("");
  const [sendEmailTo,setSendEmailTo]=useState("")

  const router= useRouter();

  async function sendEmail(){
    const res= await fetch("/api/send-email",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body: JSON.stringify({
        to:sendEmailTo,
        subject:"Welcome to NEXT js Application",
        html: "<h1> Hello </h1> <p> This email was sent using resend</p>"
      }),
    });
    if(res.ok){
      alert("Email sent!");
    }else{
      console.error(await res.text());
    }
  }


  async function handleLogin(e){
    e.preventDefault();
    const res= await fetch("/api/login",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body: JSON.stringify({setEmail}),
    });

    if(res.ok){
      router.push("/profile");
    }
  }

  return (
    <div>
      <a href="/login">Login Page</a>
      <h2>Cookie Login Form</h2>
      <form onSubmit={handleLogin}>
        <input type="email" placeholder="Enter Email" value={email} onChange={(e)=>setEmail(e.target.value)}required/>
        <button type="submit">Login</button>
      </form>

      <h2> Resend Email</h2>
      <input type="email" placeholder="Recepients Email" value={sendEmailTo} onChange={(e)=> setSendEmailTo(e.target.value)} required/>
      <button onClick={sendEmail}>Send Email</button>


    </div>
  );
}
