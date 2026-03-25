import { prisma } from "../../../lib/prisma";
import bcrypt from "bcrypt";
import { NextResponse } from "next/server";
import { createHostelDB } from "@/app/api/utils/dbCreator";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      name,
      email,
      password,
      // hostelName,
      phone,
      role,
      gstin,
      address,
    } = body;

    // ✅ VALIDATION
    if (!name || !email || !password) {
      return NextResponse.json(
        { status: false, message: "Required fields missing" },
        { status: 400 }
      );
    }

    // ✅ EMAIL VALIDATION
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { status: false, message: "Invalid email format" },
        { status: 400 }
      );
    }

    // ✅ PASSWORD VALIDATION
    if (password.length < 6) {
      return NextResponse.json(
        { status: false, message: "Password must be 6+ characters" },
        { status: 400 }
      );
    }

    // ✅ PHONE VALIDATION
    if (phone && !/^[0-9]{10}$/.test(phone)) {
      return NextResponse.json(
        { status: false, message: "Invalid phone number" },
        { status: 400 }
      );
    }

    // ✅ DUPLICATE EMAIL CHECK (OPTIMIZED)
    const existing = await prisma.admin.findUnique({
      where: { email },
    });

    if (existing) {
      return NextResponse.json(
        { status: false, message: "Email already exists" },
        { status: 400 }
      );
    }

    // ✅ HASH PASSWORD
    const hashedPassword = await bcrypt.hash(password, 10);

    // ✅ GENERATE DB NAME
//     const formatHostelName = (name: string) =>
//       name
//         .toLowerCase()
//         .replace(/\s+/g, "_")
//         .replace(/[^a-z0-9_]/g, "");

//     const getTimestamp = () => {
//       const now = new Date();
//       const date = now.toISOString().slice(0, 10).replace(/-/g, "");
//       const time = now.toTimeString().slice(0, 5).replace(":", "");
//       return `${date}_${time}`;
//     };
// console.log("STEP 1: Request received");

// const dbName = `${formatHostelName(hostelName)}_${getTimestamp()}`;

// console.log("STEP 2: DB Name =", dbName);

// await createHostelDB(dbName);

// console.log("STEP 3: DB Created");

    // THEN SAVE DATA
    const result = await prisma.$transaction(async (tx : any) => {
      const admin = await tx.admin.create({
        data: {
          name,
          email,
          password: hashedPassword,
          phone,
          role: role || "super_admin",
        },
      });

      // const hostel = await tx.hostel.create({
      //   data: {
      //     name,
      //     email,
      //     password: hashedPassword,
      //     phone,
      //     hostelName,
      //     dbName,
      //     gstin,
      //     address,
      //   },
      // });

      return { admin };
    });
    return NextResponse.json({
      status: true,
      message: "Admin registered successfully",
      data: {
        adminId: result.admin.id,
        // hostelId: result.hostel.id,
        // dbName,
      },
    });

  } catch (error: any) {
    console.error("REGISTER ERROR:", error);

    return NextResponse.json(
      {
        status: false,
        message: "Server error",
        error: error.message,
      },
      { status: 500 }
    );
  }
}