import { prisma } from "../../../lib/prisma";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { email, password } = await req.json();

        if (!email || !password) {
            return NextResponse.json(
                { status: false, message: "Email and password required" },
                { status: 400 }
            );
        }

        let user: any = await prisma.hostel.findUnique({
            where: { email },
        });
        let userType = "hostel";

        if (!user) {
            return NextResponse.json(
                { status: false, message: "User not found" },
                { status: 404 }
            );
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return NextResponse.json(
                { status: false, message: "Invalid password" },
                { status: 401 }
            );
        }

        const token = jwt.sign(
            {
                id: user.id,
                email: user.email,
                role: user.role || userType,
                type: userType,
                dbName: user.dbName || null,
            },
            process.env.JWT_SECRET!,
            { expiresIn: "1d" }
        );

        // SINGLE RESPONSE (IMPORTANT)
        const response = NextResponse.json({
            status: true,
            message: "Login successful",
            token,
            user: {
                id: user.id,
                email: user.email,
                role: user.role || userType,
                dbName: user.dbName || null,
            },
        });

        //  SET COOKIE
        response.cookies.set("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 24,
        });

        return response;

    } catch (error: any) {
        return NextResponse.json(
            { status: false, message: "Login error" },
            { status: 500 }
        );
    }
}