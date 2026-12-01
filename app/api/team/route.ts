import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { adminFirestore } from "@/lib/firebase-admin";
import { audit, requireRole } from "@/lib/server-auth";
import { cleanTeamMember, DEFAULT_TEAM, TeamMember } from "@/lib/team";

const ref = () => adminFirestore.collection("publicContent").doc("team");

export async function GET() {
  try {
    const snap = await ref().get();
    const stored = snap.data()?.members;
    const members: TeamMember[] = Array.isArray(stored) ? stored : DEFAULT_TEAM;
    return NextResponse.json({ members: [...members].sort((a, b) => a.order - b.order) });
  } catch { return NextResponse.json({ members: DEFAULT_TEAM }); }
}

export async function POST(request: Request) {
  const user = await requireRole(["super_admin"]);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await request.json().catch(() => null);
  if (!cleanTeamMember(body)) return NextResponse.json({ error: "Name, position and team are required." }, { status: 400 });
  // Transaction: concurrent adds/deletes can't overwrite each other.
  const created = await adminFirestore.runTransaction(async (tx) => {
    const data = (await tx.get(ref())).data();
    const current: TeamMember[] = Array.isArray(data?.members) ? data!.members : DEFAULT_TEAM;
    const member = { id: randomUUID(), ...cleanTeamMember(body, current.length)!, order: current.length };
    tx.set(ref(), { members: [...current, member], updatedAt: new Date(), updatedBy: user.uid });
    return member;
  });
  await audit(user.uid, "team_member_created", "teamMember", created.id, created);
  return NextResponse.json({ member: created }, { status: 201 });
}
