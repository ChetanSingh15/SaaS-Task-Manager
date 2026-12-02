"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Plus } from "lucide-react";
import { Button } from "../ui/button";

export function CreateWorkspaceLink() {
  const pathname = usePathname();
  const search = useSearchParams().toString();
  const returnTo = search ? `${pathname}?${search}` : pathname;

  return (
    <Button asChild variant="ghost" size="icon" className="size-8 shrink-0">
      <Link
        href={{ pathname: "/create-workspace", query: { returnTo } }}
        aria-label="Create workspace"
        title="Create workspace"
      >
        <Plus />
      </Link>
    </Button>
  );
}
