import { prisma } from "@/app/lib/prisma";
import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

// GET USER FROM TOKEN
const getUser = () => {
  const token = cookies().get("token")?.value;

  if (!token) return null;

  try {
    return jwt.verify(token, process.env.JWT_SECRET!);
  } catch {
    return null;
  }
};

// UPDATE PROFILE
export async function PUT(req: Request) {
  try {
    const user: any = getUser();

    if (!user) {
      return NextResponse.json(
        { status: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { name, email, phone } = body;

    // VALIDATION
    if (email && !/\S+@\S+\.\S+/.test(email)) {
      return NextResponse.json(
        { status: false, message: "Invalid email" },
        { status: 400 }
      );
    }

    if (phone && !/^[0-9]{10}$/.test(phone)) {
      return NextResponse.json(
        { status: false, message: "Invalid phone" },
        { status: 400 }
      );
    }

    const updated = await prisma.admin.update({
      where: { id: user.id },
      data: { name, email, phone },
    });

    return NextResponse.json({
      status: true,
      message: "Profile updated successfully",
      data: updated,
    });

  } catch (error) {
    return NextResponse.json(
      { status: false, message: "Update failed" },
      { status: 500 }
    );
  }
}

// CHANGE PASSWORD
export async function PATCH(req: Request) {
  try {
    const user: any = getUser();

    if (!user) {
      return NextResponse.json(
        { status: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { currentPassword, newPassword } = body;

    const admin = await prisma.admin.findUnique({
      where: { id: user.id },
    });

    if (!admin) {
      return NextResponse.json(
        { status: false, message: "User not found" },
        { status: 404 }
      );
    }

    const isMatch = await bcrypt.compare(
      currentPassword,
      admin.password
    );

    if (!isMatch) {
      return NextResponse.json(
        { status: false, message: "Incorrect current password" },
        { status: 400 }
      );
    }

    const hashed = await bcrypt.hash(newPassword, 10);

    await prisma.admin.update({
      where: { id: user.id },
      data: { password: hashed },
    });

    return NextResponse.json({
      status: true,
      message: "Password updated successfully",
    });

  } catch (error) {
    return NextResponse.json(
      { status: false, message: "Password update failed" },
      { status: 500 }
    );
  }
}