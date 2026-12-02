import { LogoutLink } from "@kinde-oss/kinde-auth-nextjs/components";
import { Bell } from "lucide-react";
import { ProfileAvatar } from "./profile-avatar";
import { Button } from "./ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Separator } from "./ui/separator";
import { ModeToggle } from "./theme-toggle";
import { SidebarTrigger } from "./ui/sidebar";

interface Props {
  workspaceName: string;
  name: string;
  email: string;
  image: string | null;
}
export const Navbar = ({ workspaceName, email, name, image }: Props) => {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between gap-3 border-b px-4 md:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <SidebarTrigger className="size-10 border" />
        <span className="truncate text-sm font-semibold" title={workspaceName}>{workspaceName}</span>
      </div>

      <div className="flex shrink-0 items-center gap-1 sm:gap-2">
        <Button variant="ghost" size="icon" aria-label="Notifications">
          <Bell />
        </Button>
        <ModeToggle />
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Account menu">
              <ProfileAvatar url={image ?? undefined} name={name} className="mx-0" />
            </Button>
          </PopoverTrigger>

          <PopoverContent align="end" className="flex flex-col items-center gap-3">
            <div className="mb-4 w-full flex flex-col items-center justify-between">
              <ProfileAvatar url={image || undefined} name={name} />
              <h2 className="text-lg font-semibold">{name}</h2>
              <p className="text-sm text-muted-foreground">{email}</p>
            </div>

            <Separator />

            <LogoutLink>Sign Out</LogoutLink>
          </PopoverContent>
        </Popover>
      </div>
    </header>
  );
};
