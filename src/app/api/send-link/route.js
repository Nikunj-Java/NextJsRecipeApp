import nodemailer from "nodemailer";
import crypto from "crypto";
import { NextResponse } from "next/server";

const tokens = {}; // TEMP storage

export async function POST(req) {
  const { email } = await req.json();

  const token = crypto.randomBytes(32).toString("hex");
  tokens[token] = email;

  const link = `http://localhost:3000/api/verify-link?token=${token}`;

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "ganitniduniyanikunj10@gmail.com",
      pass: "xywa spml vuxj zics",
    },
  });

  await transporter.sendMail({
    to: email,
    subject: "Your Magic Login Link",
    html: `<p>Click to login:</p><a href="${link}">${link}</a>`,
  });
  

  //return Response.json({ success: true });

  const res= NextResponse.json({ success: true });

  res.cookies.set("magic_email",email,{
    httpOnly:true,
    maxAge:10*60, //10 minutes
    path:"/",
    sameSite:"lax",
  })

  return res;
}
