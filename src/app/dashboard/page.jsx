import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { Logout as LogoutButton } from "../LogoutButton";
 

export default async function DashboardPage() {
    const session = await getServerSession();
    console.log("Session Data:", session);
    if(!session){
        redirect('/signin');
    }
    return (
      <div>
        <h1>Dashboard</h1>
        <p>Welcome, {session.user.name}!</p>
        <p>Your email: {session.user.email}</p>
        <img src={session.user.image} alt="User Image" width={100} height={100} />
         <LogoutButton />
         
      </div>
    );
  }