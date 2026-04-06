"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { clearSession, hasAccessToken } from "@/lib/auth-client";

export default function AppHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const isAuthRoute = pathname.startsWith("/auth");
  const [isAuthed, setIsAuthed] = useState(false);

  useEffect(() => {
    const syncAuth = () => setIsAuthed(hasAccessToken());

    syncAuth();
    window.addEventListener("storage", syncAuth);
    window.addEventListener("auth-state-change", syncAuth);
    return () => {
      window.removeEventListener("storage", syncAuth);
      window.removeEventListener("auth-state-change", syncAuth);
    };
  }, []);

  function handleLogout() {
    clearSession();
    router.replace("/auth/login");
  }

  return (
    <header className="w-full border-b bg-background">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3">
        <Button asChild variant="link" className="p-0 text-base font-semibold">
          <Link href="/">ProBlog</Link>
        </Button>
        {!isAuthRoute && isAuthed ? (
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button variant="outline" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        ) : null}
      </div>
    </header>
  );
}
