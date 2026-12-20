"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";

interface SmartCollectionLinkProps {
  children: ReactNode;
  className?: string;
}

export default function SmartCollectionLink({
  children,
  className,
}: SmartCollectionLinkProps) {
  const router = useRouter();

  function returnToCollection(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();

    const storedOrigin = sessionStorage.getItem("collection-navigation-origin");
    let hasValidCollectionHistory = false;

    if (storedOrigin) {
      try {
        const origin = JSON.parse(storedOrigin) as {
          destination?: unknown;
          historyLength?: unknown;
        };

        hasValidCollectionHistory =
          origin.destination === window.location.pathname &&
          typeof origin.historyLength === "number" &&
          window.history.length > origin.historyLength;
      } catch {
        hasValidCollectionHistory = false;
      }
    }

    sessionStorage.removeItem("collection-navigation-origin");

    if (hasValidCollectionHistory) {
      router.back();
      return;
    }

    router.push("/coleccion");
  }

  return (
    <Link className={className} href="/coleccion" onClick={returnToCollection}>
      {children}
    </Link>
  );
}
