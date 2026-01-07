"use client";

import { signOut } from "next-auth/react";

export function Logout(){
    return (
        <button onClick={() => signOut({callbackUrl:"/signin"})} style={{
            padding: 10, 
            marginTop:20,
            backgroundColor: "#dc2626",
            color:"white",
            border:"none",
            cursor:"pointer"}}>
            Logout
        </button>
    )
}