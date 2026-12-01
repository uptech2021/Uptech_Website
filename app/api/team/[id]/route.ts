import { NextResponse } from "next/server";
import { adminFirestore } from "@/lib/firebase-admin";
import { audit, requireRole } from "@/lib/server-auth";
import { cleanTeamMember, DEFAULT_TEAM, TeamMember } from "@/lib/team";

const ref = () => adminFirestore.collection("publicContent").doc("team");
const membersOf = (data: FirebaseFirestore.DocumentData | undefined) =>
  (Array.isArray(data?.members) ? data!.members : DEFAULT_TEAM) as TeamMember[];

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await requireRole(["super_admin"]);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const body = await request.json().catch(() => null);
  // Transaction: concurrent edits/deletes can't overwrite each other.
  const result = await adminFirestore.runTransaction(async (tx) => {
    const current = membersOf((await tx.get(ref())).data());
    const index = current.findIndex((member) => member.id === id);
    if (index < 0) return { status: 404 as const };
    const cleaned = cleanTeamMember(body, current[index].order);
    if (!cleaned) return { status: 400 as const };
    const updated = { id, ...cleaned };
    const members = [...current];
    members[index] = updated;
    tx.set(ref(), { members, updatedAt: new Date(), updatedBy: user.uid });
    return { status: 200 as const, updated };
  });
  if (result.status === 404) return NextResponse.json({ error: "Team member not found." }, { status: 404 });
  if (result.status === 400) return NextResponse.json({ error: "Name, position and team are required." }, { status: 400 });
  await audit(user.uid, "team_member_updated", "teamMember", id, result.updated);
  return NextResponse.json({ member: result.updated });
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await requireRole(["super_admin"]);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const found = await adminFirestore.runTransaction(async (tx) => {
    const current = membersOf((await tx.get(ref())).data());
    if (!current.some((member) => member.id === id)) return false;
    const members = current.filter((member) => member.id !== id).map((member, order) => ({ ...member, order }));
    tx.set(ref(), { members, updatedAt: new Date(), updatedBy: user.uid });
    return true;
  });
  if (!found) return NextResponse.json({ error: "Team member not found." }, { status: 404 });
  await audit(user.uid, "team_member_deleted", "teamMember", id);
  return NextResponse.json({ success: true });
}
