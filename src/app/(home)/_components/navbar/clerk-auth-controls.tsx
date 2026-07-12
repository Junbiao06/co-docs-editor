"use client";

import { SignInButton, UserButton, OrganizationSwitcher } from "@clerk/nextjs";
import { Authenticated, Unauthenticated } from "convex/react";
import { User } from "lucide-react";

import { Button } from "@/components/ui/button";

export const ClerkAuthControlsFallback = () => {
  return (
    <div className="flex min-w-14 items-center justify-end" aria-hidden="true">
      <div className="h-9 w-20 rounded-full bg-muted" />
    </div>
  );
};

export const ClerkAuthControls = () => {
  return (
    <div className="flex min-w-16 min-h-12 items-center justify-end">
      <Unauthenticated>
        <SignInButton>
          <Button
            variant="default"
            className="cursor-pointer rounded-full text-md font-semibold p-2"
          >
            <span>Sign In</span>
            <User />
          </Button>
        </SignInButton>
      </Unauthenticated>
      <Authenticated>
        <div className="flex items-center gap-2">
          <OrganizationSwitcher
            afterCreateOrganizationUrl="/"
            afterLeaveOrganizationUrl="/"
            afterSelectOrganizationUrl="/"
            afterSelectPersonalUrl="/"
          />
          <UserButton
            appearance={{
              elements: {
                userButtonAvatarBox: {
                  height: "2.5rem",
                  width: "2.5rem",
                },
              },
            }}
          />
        </div>
      </Authenticated>
    </div>
  );
};
