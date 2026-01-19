import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const where =
      session.user.role === "ADMIN" ? {} : { userId: session.user.id };

    const schedules = await prisma.schedule.findMany({
      where,
      include: {
        user: {
          select: { id: true, name: true, email: true, phone: true },
        },
      },
      orderBy: { date: "asc" },
    });

    return NextResponse.json(schedules);
  } catch (error) {
    console.error("Get schedules error:", error);
    return NextResponse.json(
      { message: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { date, time, address, notes } = await request.json();

    if (!date || !time || !address) {
      return NextResponse.json(
        { message: "Tanggal, waktu, dan alamat diperlukan" },
        { status: 400 }
      );
    }

    const schedule = await prisma.schedule.create({
      data: {
        userId: session.user.id,
        date: new Date(date),
        time,
        address,
        notes: notes || null,
        status: "SCHEDULED",
      },
    });

    return NextResponse.json(
      { message: "Jadwal berhasil dibuat", schedule },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create schedule error:", error);
    return NextResponse.json(
      { message: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
}
