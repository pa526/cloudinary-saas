import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const videos = await prisma.video.findMany({
      orderBy: { createdAt: "desc" },
    })
    return NextResponse.json(videos)
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: "Error fetching videos" }, { status: 500 })
  }
}