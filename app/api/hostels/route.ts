// import { prisma } from "@/app/lib/prisma";
// import { NextResponse } from "next/server";
// import bcrypt from "bcrypt";

// // ✅ GET ALL ADMINS
// export async function GET() {
//   try {
//     const admins = await prisma.admin.findMany();

//     return NextResponse.json({
//       status: true,
//       message: "Admins fetched",
//       data: admins,
//     });

//   } catch (error) {
//     return NextResponse.json(
//       { status: false, message: "Error fetching admins" },
//       { status: 500 }
//     );
//   }
// }

// // ✅ CREATE ADMIN
// export async function POST(req: Request) {
//   try {
//     const body = await req.json();
//     const { name, email, password, phone, role } = body;

//     // 🔴 VALIDATION
//     if (!name || !email || !password) {
//       return NextResponse.json(
//         { status: false, message: "Required fields missing" },
//         { status: 400 }
//       );
//     }

//     // 🔴 EMAIL CHECK
//     const existing = await prisma.admin.findUnique({
//       where: { email },
//     });

//     if (existing) {
//       return NextResponse.json(
//         { status: false, message: "Email already exists" },
//         { status: 400 }
//       );
//     }

//     const hashed = await bcrypt.hash(password, 10);

//     const admin = await prisma.admin.create({
//       data: {
//         name,
//         email,
//         password: hashed,
//         phone,
//         role,
//       },
//     });

//     return NextResponse.json({
//       status: true,
//       message: "Admin created successfully",
//       data: admin,
//     });

//   } catch (error) {
//     return NextResponse.json(
//       { status: false, message: "Error creating admin" },
//       { status: 500 }
//     );
//   }
// }

// // ✅ UPDATE ADMIN
// export async function PUT(req: Request) {
//   try {
//     const body = await req.json();
//     const { id, name, email, password, phone, role } = body;

//     if (!id) {
//       return NextResponse.json(
//         { status: false, message: "ID required" },
//         { status: 400 }
//       );
//     }

//     // 🔴 VALIDATION
//     if (email) {
//       const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//       if (!emailRegex.test(email)) {
//         return NextResponse.json(
//           { status: false, message: "Invalid email format" },
//           { status: 400 }
//         );
//       }
//     }

//     if (phone) {
//       const phoneRegex = /^[0-9]{10}$/;
//       if (!phoneRegex.test(phone)) {
//         return NextResponse.json(
//           { status: false, message: "Phone must be 10 digits" },
//           { status: 400 }
//         );
//       }
//     }

//     const existingAdmin = await prisma.admin.findUnique({
//       where: { id: Number(id) },
//     });

//     if (!existingAdmin) {
//       return NextResponse.json(
//         { status: false, message: "Admin not found" },
//         { status: 404 }
//       );
//     }

//     // 🔴 DUPLICATE EMAIL CHECK
//     if (email && email !== existingAdmin.email) {
//       const emailExists = await prisma.admin.findUnique({
//         where: { email },
//       });

//       if (emailExists) {
//         return NextResponse.json(
//           { status: false, message: "Email already in use" },
//           { status: 400 }
//         );
//       }
//     }

//     let updateData: any = {};

//     if (name) updateData.name = name;
//     if (email) updateData.email = email;
//     if (phone) updateData.phone = phone;
//     if (role) updateData.role = role;

//     if (password) {
//       const hashed = await bcrypt.hash(password, 10);
//       updateData.password = hashed;
//     }

//     const updatedAdmin = await prisma.admin.update({
//       where: { id: Number(id) },
//       data: updateData,
//     });

//     return NextResponse.json({
//       status: true,
//       message: "Admin updated successfully",
//       data: updatedAdmin,
//     });

//   } catch (error) {
//     return NextResponse.json(
//       { status: false, message: "Error updating admin" },
//       { status: 500 }
//     );
//   }
// }

// // ✅ DELETE ADMIN
// export async function DELETE(req: Request) {
//   try {
//     const { searchParams } = new URL(req.url);
//     const id = searchParams.get("id");

//     if (!id) {
//       return NextResponse.json(
//         { status: false, message: "ID required" },
//         { status: 400 }
//       );
//     }

//     await prisma.admin.delete({
//       where: { id: Number(id) },
//     });

//     return NextResponse.json({
//       status: true,
//       message: "Admin deleted successfully",
//     });

//   } catch (error) {
//     return NextResponse.json(
//       { status: false, message: "Error deleting admin" },
//       { status: 500 }
//     );
//   }
// }


import { prisma } from "../../lib/prisma";
import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { createHostelDB } from "@/app/api/utils/dbCreator";
import { PrismaClient } from "@prisma/client";

/* DYNAMIC TENANT DB */
const getTenantDB = (dbName: string) => {
  return new PrismaClient({
    datasources: {
      db: {
        url: `mysql://root:root@localhost:3307/${dbName}`,
      },
    },
  });
};

// CREATE HOSTEL (POST)

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      name,
      hostelName,
      email,
      password,
      phone,
      gstin,
      address,
    } = body;

    if (!hostelName || !email || !password) {
      return NextResponse.json({
        status: false,
        message: "Required fields missing",
      });
    }

    // 🔒 HASH PASSWORD
    const hashedPassword = await bcrypt.hash(password, 10);

    // 🏷️ DB NAME
    const dbName =
      hostelName.toLowerCase().replace(/\s+/g, "_") +
      "_" +
      Date.now();

    // 🧱 CREATE DB + TABLES
    await createHostelDB(dbName);

    const payload = {
      name,
      hostelName,
      email,
      password: hashedPassword,
      phone,
      gstin,
      address,
      dbName,
    }

    // ✅ SAVE ONLY REFERENCE IN MAIN DB
    await prisma.hostel.create({
      data: payload,
    });

    delete payload.hostelName;
console.log(process.env["HOSTEL_APP"] + "/api/auth/register");

    const res = await fetch(process.env["HOSTEL_APP"] + "/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    console.log(await res?.json());


    return NextResponse.json({
      status: true,
      message: "Hostel + Admin created successfully",
      dbName,
    });

  } catch (error: any) {
    console.error("ERROR:", error);

    return NextResponse.json({
      status: false,
      message: "Server error",
      error: error.message,
    });
  }
}

// GET ALL HOSTELS (GET)

export async function GET() {
  try {
    const hostels = await prisma.hostel.findMany({
      orderBy: { id: "desc" },
    });

    return NextResponse.json({
      status: true,
      data: hostels,
    });

  } catch (error: any) {
    return NextResponse.json({
      status: false,
      message: "Error fetching hostels",
    });
  }
}

//  UPDATE HOSTEL (PUT)

export async function PUT(req: Request) {
  try {
    const body = await req.json();

    const {
      id,
      hostelName,
      email,
      password,
      phone,
      gstin,
      address,
    } = body;

    if (!id) {
      return NextResponse.json({
        status: false,
        message: "Hostel ID required",
      });
    }

    let updateData: any = {
      hostelName,
      email,
      phone,
      gstin,
      address,
    };

    //  If password updated
    if (password) {
      updateData.password = await bcrypt.hash(password, 10);
    }

    const updatedHostel = await prisma.hostel.update({
      where: { id },
      data: updateData,
    });

    return NextResponse.json({
      status: true,
      message: "Hostel updated successfully",
      data: updatedHostel,
    });

  } catch (error: any) {
    console.error("UPDATE ERROR:", error);

    return NextResponse.json({
      status: false,
      message: "Update failed",
    });
  }
}

// DELETE HOSTEL (DELETE)

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = Number(searchParams.get("id"));

    if (!id) {
      return NextResponse.json({
        status: false,
        message: "ID required",
      });
    }

    const hostel = await prisma.hostel.findUnique({
      where: { id },
    });

    if (!hostel) {
      return NextResponse.json({
        status: false,
        message: "Hostel not found",
      });
    }

    // OPTIONAL: DROP DATABASE
    const dbName = hostel.dbName;

    // await prisma.$executeRawUnsafe(`DROP DATABASE ${dbName}`);

    await prisma.hostel.delete({
      where: { id },
    });

    return NextResponse.json({
      status: true,
      message: "Hostel deleted successfully",
    });

  } catch (error: any) {
    console.error("DELETE ERROR:", error);

    return NextResponse.json({
      status: false,
      message: "Delete failed",
    });
  }
}