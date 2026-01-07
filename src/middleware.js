import { NextResponse } from "next/server";

//simple edge safe nonce
function generateNonce(){
    const array= new Uint8Array(16);
    crypto.getRandomValues(array);
    return btoa(String.fromCharCode(...array));
}


export function middleware(request) {
    //for Production Ready we can go with nonce
    const nonce= generateNonce();
 

    const response = NextResponse.next();
    response.headers.set(
        "Content-Security-Policy",

        `
        default-src 'self';
        script-src 'self' 'nonce-${nonce}';
        style-src 'self' 'nonce-${nonce}';
        img-src 'self' data:;
        font-src 'self';
        connect-src 'self';
        frame-ancestors 'none';
        base-uri 'self';
        form-action 'self';
    `.replace(/\s{2,}/g, " ").trim()
    )
    response.headers.set("x-nonce",nonce);
    

    
    const user = request.cookies.get("user")?.value;

    //console.log("Middleware is Working!")

    //protect profile routes
    if (!user && request.nextUrl.pathname.startsWith("/profile")) {
        return NextResponse.redirect(new URL("/", request.url));
    }
    return NextResponse.next(),response;
    
}

//aply middleware ONLY to these routes
export const config = {
    matcher: ["/profile/:path*"],
}