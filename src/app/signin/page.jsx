"use client";

import { signIn } from "next-auth/react";

export default function SignInPage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <h1 className="text-4xl font-bold mb-8">Sign In</h1>
            <button onClick={() => signIn('github',{callbackUrl:"/dashboard"})} style={{
                 padding: 10, 
                 marginTop:20, 
                 backgroundColor: "#24292e",
                 color:"white",
                 border:"none",
                 cursor:"pointer"}}>
                Sign in with GitHub
            </button>
            
        </div>
    );
}