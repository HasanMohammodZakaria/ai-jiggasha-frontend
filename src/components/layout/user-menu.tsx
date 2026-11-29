"use client";

import { KeyRound, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

import { ChangePasswordDialog } from "../../features/auth/components/change-password-dialog";
import { useLogout } from "../../features/auth/queries";
import { getErrorMessage } from "../../lib/api/errors";
import { getInitials } from "../../lib/format";
import type { User } from "../../types/auth";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

/** Avatar and name, opening a menu with account details, change password and log out. */
export function UserMenu({ user }: { user: User }) {
  const router = useRouter();
  const logout = useLogout();
  const [passwordDialogOpen, setPasswordDialogOpen] = useState(false);

  function handleLogout() {
    logout.mutate(undefined, {
      onSuccess: () => router.replace("/login"),
      onError: (error) => toast.error(getErrorMessage(error, "Could not log out. Please try again.")),
    });
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            className="h-11 gap-2 rounded-full px-1.5 sm:pr-3 lg:h-10"
            aria-label={`Account menu for ${user.fullName}`}
          >
            <Avatar className="size-8">
              {user.avatarUrl ? (
                <AvatarImage src={user.avatarUrl} alt="" referrerPolicy="no-referrer" />
              ) : null}
              <AvatarFallback className="text-xs">{getInitials(user.fullName)}</AvatarFallback>
            </Avatar>
            <span className="hidden max-w-40 truncate text-sm font-medium sm:inline">
              {user.fullName}
            </span>
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="w-64">
          <DropdownMenuLabel className="space-y-0.5 font-normal">
            <p className="truncate text-sm font-medium">{user.fullName}</p>
            <p className="truncate text-xs text-muted-foreground">{user.email}</p>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onSelect={() => setPasswordDialogOpen(true)}>
            <KeyRound aria-hidden="true" strokeWidth={1.75} className="size-4" />
            Change password
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={handleLogout} disabled={logout.isPending}>
            <LogOut aria-hidden="true" strokeWidth={1.75} className="size-4" />
            {logout.isPending ? "Logging out…" : "Log out"}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <ChangePasswordDialog open={passwordDialogOpen} onOpenChange={setPasswordDialogOpen} />
    </>
  );
}
