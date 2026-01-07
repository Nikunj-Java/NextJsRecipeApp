import { Resend } from "resend";
import { success } from "zod";

const resend= new Resend(process.env.RESEND_API_KEY);

export async function POST(req){
    try {
        
        const {to}= await req.json();
         if(!to){
            return new Response ("Missing Fields",{status:400});
         }
         const data= await resend.emails.send({
            from:"My App <onbording@resend.dev>",
            to,
            subject:"Welcome to NEXT Js Application",
            html:"<h1> Hello </h1> <p> This email was sent using resend</p>"
         });
         return Response.json({success:true,data});
    } catch (error) {
        console.log(error);
        return new Response("Email Failed",{status: 500});
        
    }
}