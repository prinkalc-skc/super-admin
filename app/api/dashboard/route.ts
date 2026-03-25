import { prisma } from "../../lib/prisma";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const range = searchParams.get("range") || "30"; // 7, 30, 365

    const days = Number(range);
    const startDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

    // ✅ TOTAL HOSTELS
    const totalHostels = await prisma.hostel.count();

    // ✅ TOTAL ADMINS
    const totalAdmins = await prisma.admin.count();

    // ✅ NEW HOSTELS IN RANGE
    const newHostels = await prisma.hostel.count({
      where: {
        createdAt: {
          gte: startDate,
        },
      },
    });

    // ✅ PREVIOUS PERIOD (for growth %)
    const prevStart = new Date(
      startDate.getTime() - days * 24 * 60 * 60 * 1000
    );

    const prevHostels = await prisma.hostel.count({
      where: {
        createdAt: {
          gte: prevStart,
          lt: startDate,
        },
      },
    });

    // ✅ GROWTH %
    const growth =
      prevHostels === 0
        ? 100
        : ((newHostels - prevHostels) / prevHostels) * 100;

    // ✅ ACTIVE HOSTELS
    const activeHostels = await prisma.hostel.count({
      where: {
        updatedAt: {
          gte: startDate,
        },
      },
    });

    // ✅ RECENT ADMINS
    const recentAdmins = await prisma.admin.findMany({
      take: 5,
      orderBy: { id: "desc" },
      select: {
        name: true,
        role: true,
      },
    });

    // ✅ CHART DATA (GROUP BY MONTH)
    const allHostels = await prisma.hostel.findMany({
      select: {
        createdAt: true,
      },
    });

    const monthlyMap: any = {};

    allHostels.forEach((h: any) => {
      const date = new Date(h.createdAt);
      const key = date.toLocaleString("default", { month: "short" });

      monthlyMap[key] = (monthlyMap[key] || 0) + 1;
    });

    const chartData = Object.keys(monthlyMap).map((key) => ({
      name: key,
      hostels: monthlyMap[key],
    }));

    return NextResponse.json({
      status: true,
      data: {
        totalHostels,
        totalAdmins,
        newHostels,
        activeHostels,
        growth: growth.toFixed(1),
        recentAdmins,
        chartData,
      },
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json({
      status: false,
      message: "Dashboard error",
    });
  }
}