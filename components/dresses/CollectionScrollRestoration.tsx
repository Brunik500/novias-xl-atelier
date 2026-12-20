"use client";

import { useEffect } from "react";

const scrollPositionKey = "collection-scroll-position";
const handledDocumentKey = "collection-scroll-document";
const navigationOriginKey = "collection-navigation-origin";

function belongsToCollection(pathname: string) {
  return pathname === "/coleccion" || pathname.startsWith("/vestidos/");
}

function getNavigationType() {
  const [navigationEntry] = performance.getEntriesByType(
    "navigation",
  ) as PerformanceNavigationTiming[];

  return navigationEntry?.type;
}

export default function CollectionScrollRestoration() {
  useEffect(() => {
    const documentId = String(performance.timeOrigin);
    const handledDocument = sessionStorage.getItem(handledDocumentKey);
    const isUnhandledReload =
      getNavigationType() === "reload" && handledDocument !== documentId;

    sessionStorage.setItem(handledDocumentKey, documentId);

    if (isUnhandledReload) {
      sessionStorage.removeItem(scrollPositionKey);
      sessionStorage.removeItem(navigationOriginKey);
      window.scrollTo(0, 0);
    } else if (window.location.pathname === "/coleccion") {
      const storedValue = sessionStorage.getItem(scrollPositionKey);
      const storedPosition = Number(storedValue);

      if (
        storedValue !== null &&
        Number.isFinite(storedPosition) &&
        storedPosition >= 0
      ) {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => window.scrollTo(0, storedPosition));
        });
      }
    }

    function handleNavigation(event: MouseEvent) {
      const target = event.target;

      if (!(target instanceof Element)) return;

      const link = target.closest<HTMLAnchorElement>("a[href]");

      if (!link) return;

      if (link.target === "_blank") return;

      const destination = new URL(link.href, window.location.href);

      if (destination.origin !== window.location.origin) {
        sessionStorage.removeItem(scrollPositionKey);
        return;
      }

      if (
        window.location.pathname === "/coleccion" &&
        destination.pathname.startsWith("/vestidos/")
      ) {
        sessionStorage.setItem(scrollPositionKey, String(window.scrollY));
        sessionStorage.setItem(
          navigationOriginKey,
          JSON.stringify({
            destination: destination.pathname,
            historyLength: window.history.length,
          }),
        );
        return;
      }

      if (
        window.location.pathname.startsWith("/vestidos/") &&
        destination.pathname.startsWith("/vestidos/")
      ) {
        const storedOrigin = sessionStorage.getItem(navigationOriginKey);

        if (storedOrigin) {
          try {
            const origin = JSON.parse(storedOrigin) as Record<string, unknown>;
            sessionStorage.setItem(
              navigationOriginKey,
              JSON.stringify({ ...origin, destination: destination.pathname }),
            );
          } catch {
            sessionStorage.removeItem(navigationOriginKey);
          }
        }

        return;
      }

      if (!belongsToCollection(destination.pathname)) {
        sessionStorage.removeItem(scrollPositionKey);
        sessionStorage.removeItem(navigationOriginKey);
      }
    }

    function handleHistoryNavigation() {
      window.setTimeout(() => {
        if (!belongsToCollection(window.location.pathname)) {
          sessionStorage.removeItem(scrollPositionKey);
          sessionStorage.removeItem(navigationOriginKey);
        }
      });
    }

    document.addEventListener("click", handleNavigation, true);
    window.addEventListener("popstate", handleHistoryNavigation);

    return () => {
      document.removeEventListener("click", handleNavigation, true);
      window.removeEventListener("popstate", handleHistoryNavigation);
    };
  }, []);

  return null;
}
