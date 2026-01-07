"use client";
import { useRouter } from "next/navigation";

export default function LogoutProfile() {
  const router = useRouter();

  async function logout() {
    await fetch("/api/logout", { method: "POST" });
    router.push("/");
  }

  return <button onClick={logout}>Logout</button>;
}
