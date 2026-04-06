"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  clearSession,
  hasAccessToken,
  syncSessionCookie,
} from "@/lib/auth-client";

export default function AuthGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const isAuthRoute = pathname.startsWith("/auth");
    const tokenPresent = hasAccessToken();

    if (tokenPresent) {
      syncSessionCookie();
      if (isAuthRoute) {
        const params = new URLSearchParams(window.location.search);
        router.replace(params.get("redirectTo") || "/");
        return;
      }
      setReady(true);
      return;
    }

    clearSession();
    if (isAuthRoute) {
      setReady(true);
      return;
    }

    const redirectTo = `${pathname}${window.location.search}`;
    router.replace(`/auth/login?redirectTo=${encodeURIComponent(redirectTo)}`);
  }, [pathname, router]);

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center px-4 text-sm text-muted-foreground">
        Checking session...
      </div>
    );
  }

  return <>{children}</>;
}
