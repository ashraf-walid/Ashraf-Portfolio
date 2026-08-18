import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { requireAuth } from "@/lib/auth";

function cleanString(value, maxLength) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export async function GET(req) {
  try {
    requireAuth(req);

    const client = await clientPromise;
    const db = client.db("c");
    const profiles = await db.collection("visitorProfiles").find({}).toArray();

    return NextResponse.json(profiles, { status: 200 });
  } catch (error) {
    if (error.name === "AuthError") {
      return NextResponse.json({ error: error.message }, { status: 401 });
    }
    if (error.name === "ForbiddenError") {
      return NextResponse.json({ error: error.message }, { status: 403 });
    }
    console.error("Error fetching visitor profiles:", error);
    return NextResponse.json(
      { error: "Failed to fetch visitor profiles" },
      { status: 500 }
    );
  }
}

export async function PUT(req) {
  try {
    requireAuth(req);

    const body = await req.json();
    const visitorId = cleanString(body.visitorId, 100);
    const displayName = cleanString(body.displayName, 80);
    const note = cleanString(body.note, 500);

    if (!visitorId) {
      return NextResponse.json(
        { error: "visitorId is required" },
        { status: 400 }
      );
    }

    if (!displayName) {
      return NextResponse.json(
        { error: "displayName is required" },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db("c");
    
    db.collection("visitorProfiles").createIndex({ visitorId: 1 }, { unique: true }).catch(() => {});

    const updatedAt = new Date();

    const profile = await db.collection("visitorProfiles").findOneAndUpdate(
      { visitorId },
      {
        $set: { visitorId, displayName, note, updatedAt },
      },
      { upsert: true, returnDocument: "after" }
    );

    return NextResponse.json(profile, { status: 200 });
  } catch (error) {
    console.error("Error saving visitor profile:", error);
    return NextResponse.json(
      { error: "Failed to save visitor profile" },
      { status: 500 }
    );
  }
}

export async function DELETE(req) {
  try {
    requireAuth(req);

    const body = await req.json();
    const visitorId = cleanString(body.visitorId, 100);

    if (!visitorId) {
      return NextResponse.json(
        { error: "visitorId is required" },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db("c");
    await db.collection("visitorProfiles").deleteOne({ visitorId });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Error deleting visitor profile:", error);
    return NextResponse.json(
      { error: "Failed to delete visitor profile" },
      { status: 500 }
    );
  }
}
