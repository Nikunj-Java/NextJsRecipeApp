import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import LogoutProfile from "../LogoutProfile";


export default async function ProfilePage(){
    const cookiStore= await cookies();
    const user=cookiStore.get("user")?.value;
    //console.log(user);
     
    return(
        <div>
            <h2>Dashboard</h2>
            <p> Welcome ,{user}</p>
            <LogoutProfile/>
        </div>
    )
}