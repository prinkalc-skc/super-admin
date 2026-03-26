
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

    // HASH PASSWORD
    const hashedPassword = await bcrypt.hash(password, 10);

    //  DB NAME
    const dbName =
      hostelName.toLowerCase().replace(/\s+/g, "_") +
      "_" +
      Date.now();

    // CREATE DB + TABLES
    await createHostelDB(dbName);

    const migrate = await fetch(process.env["HOSTEL_APP"] + "/migrate", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "x-db-name": dbName
      },
    });
    const migrateRes = await migrate.json();
    console.log(migrateRes);

    if (migrateRes?.status) {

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

      // SAVE ONLY REFERENCE IN MAIN DB
      await prisma.hostel.create({
        data: payload,
      });

      delete payload.hostelName;
      console.log(process.env["HOSTEL_APP"] + "/api/auth/register");

      const res = await fetch(process.env["HOSTEL_APP"] + "/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-db-name": dbName
        },
        body: JSON.stringify({ ...payload, password }),
      });

      console.log(await res?.json());


      return NextResponse.json({
        status: true,
        message: "Hostel + Admin created successfully",
        dbName,
      });
    } else {

      return NextResponse.json({
        status: false,
        message: "Server error",
        error: migrateRes,
      });
    }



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