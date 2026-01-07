import { cookies } from "next/headers";

export async function POST(req) {
  const { email } = await req.json();

  if (!email) {
    return new Response("Email required", { status: 400 });
  }

  const cookieStore= await cookies();
  cookieStore.set("user", email, {
    httpOnly: true,
    secure: false,
    path: "/",
    maxAge: 60 * 60, // 1 hour
  });

  return Response.json({ success: true });
}
