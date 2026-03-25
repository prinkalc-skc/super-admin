import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { redirect } from "next/navigation";

export default function Home() {
  const token = cookies().get("token")?.value;

  if (token) {
    try {
      jwt.verify(token, process.env.JWT_SECRET!);
      redirect("/dashboard");
    } catch {
      redirect("/login");
    }
  } else {
    redirect("/login");
  }
}