import { notFound } from "next/navigation";
import { userRequired } from "@/app/data/user/is-User-Authenticated";
import { ProfileAvatar } from "@/components/profile-avatar";
import { db } from "@/lib/db";

export default async function MembersPage({ params }: { params: Promise<{ workspaceId: string }> }) {
  const { workspaceId } = await params;
  const { user } = await userRequired();
  const workspace = await db.workspace.findFirst({
    where: { id: workspaceId, members: { some: { userId: user.id } } },
    select: {
      name: true,
      members: {
        select: { userId: true, acessLevel: true, user: { select: { name: true, image: true } } },
        orderBy: [{ acessLevel: "asc" }, { user: { name: "asc" } }],
      },
    },
  });
  if (!workspace) notFound();

  return (
    <section className="mx-auto max-w-3xl space-y-4">
      <header>
        <h2 className="text-2xl font-semibold">Members</h2>
        <p className="text-sm text-muted-foreground">{workspace.name}</p>
      </header>
      <ul className="divide-y rounded-lg border">
        {workspace.members.map(member => (
          <li key={member.userId} className="flex items-center gap-3 px-4 py-3">
            <ProfileAvatar name={member.user.name} url={member.user.image ?? undefined} className="mx-0" />
            <span className="min-w-0 flex-1 break-words font-medium">{member.user.name}</span>
            <span className="rounded-md bg-muted px-2 py-1 text-xs font-medium capitalize">
              {member.acessLevel.toLowerCase()}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
