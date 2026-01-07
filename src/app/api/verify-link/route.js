import { redirect } from "next/navigation";
import { NextResponse } from "next/server";


export async function GET(req) {
    const email = req.cookies.get("magic_email")?.value;



    if (!email) {
        return new Response("Invalid or expired link", { status: 400 });
    }

    const res = NextResponse.redirect(
        new URL("/dashboard", req.url)
    );

    res.cookies.delete("magic_email");
    return res;

}
