import { prisma } from "../../../lib/prisma";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

import { cookies } from "next/headers";

export async function GET() {
  try {
    const cookieStore = cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return Response.json({ status: false }, { status: 401 });
    }

    const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);

    const admin = await prisma.admin.findUnique({
      where: { id: decoded.id },
      select: { name: true, email: true, role: true },
    });

    return Response.json({
      status: true,
      data: admin,
    });

  } catch {
    return Response.json({ status: false }, { status: 401 });
  }
}