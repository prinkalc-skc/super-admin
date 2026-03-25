import { prisma } from "../../lib/prisma";
import bcrypt from "bcrypt";

// GET
export async function GET() {
  const admins = await prisma.admin.findMany({
    orderBy: { id: "desc" },
  });

  return Response.json({
    status: true,
    data: admins,
  });
}

// POST
export async function POST(req: Request) {
  const { name, email, password, phone, role } = await req.json();

  if (!name || !email || !password) {
    return Response.json(
      { status: false, message: "Required fields missing" },
      { status: 400 }
    );
  }

  const existing = await prisma.admin.findUnique({
    where: { email },
  });

  if (existing) {
    return Response.json(
      { status: false, message: "Email already exists" },
      { status: 400 }
    );
  }

  const hashed = await bcrypt.hash(password, 10);

  const admin = await prisma.admin.create({
    data: {
      name,
      email,
      password: hashed,
      phone,
      role: role || "super_admin",
    },
  });

  return Response.json({
    status: true,
    data: admin,
  });
}