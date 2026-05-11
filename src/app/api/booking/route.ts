import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    const body = await req.json();
    const { serviceId, doctorId, date, timeSlot, patientInfo } = body;

    // In a real app, if the user isn't logged in, we might create a guest patient profile or require login.
    // For this simulation, we'll assume an admin/patient is booking or we just use dummy logic.

    return NextResponse.json({ success: true, message: "Booking confirmed" });
  } catch (error) {
    return NextResponse.json({ error: "Failed to book appointment" }, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const doctorId = searchParams.get("doctorId");
    const date = searchParams.get("date");

    if (!doctorId || !date) {
      return NextResponse.json({ error: "Missing parameters" }, { status: 400 });
    }

    // Fetch existing appointments for the doctor on that date to prevent double booking
    const appointments = await prisma.appointment.findMany({
      where: {
        doctorId,
        date: new Date(date),
        status: {
          not: "CANCELLED"
        }
      },
      select: { timeSlot: true }
    });

    const bookedSlots = appointments.map(a => a.timeSlot);
    
    // Generate all available slots and filter out booked ones
    const allSlots = ["09:00 AM", "10:00 AM", "11:00 AM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"];
    const availableSlots = allSlots.filter(slot => !bookedSlots.includes(slot));

    return NextResponse.json({ availableSlots });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch slots" }, { status: 500 });
  }
}
