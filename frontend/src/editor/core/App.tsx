import { Suspense, lazy, useEffect, useState, type ReactNode } from "react";
import { Routes, Route } from "react-router-dom";
// oxlint-disable-next-line no-restricted-imports -- MIT Tauri runtime bridge for core-only desktop build
import { invoke, isTauri } from "@tauri-apps/api/core";
// oxlint-disable-next-line no-restricted-imports -- MIT Tauri runtime bridge for core-only desktop build
import { listen } from "@tauri-apps/api/event";
// oxlint-disable-next-line no-restricted-imports -- MIT Tauri runtime bridge for core-only desktop build
import { readFile } from "@tauri-apps/plugin-fs";
import { AppProviders } from "@editor/components/AppProviders";
import { PlatformProviders } from "@editor/components/PlatformProviders";
import { PublicRouteProviders } from "@editor/components/PublicRouteProviders";
import { AppFrame } from "@editor/components/layout/AppFrame";
import { AppLayout } from "@editor/components/AppLayout";
import { LoadingFallback } from "@editor/components/shared/LoadingFallback";
import { AppRoot } from "@editor/components/layout/AppRoot";
import Onboarding from "@editor/components/onboarding/Onboarding";
import { useFileActions } from "@editor/contexts/file/fileHooks";

const MobileScannerPage = lazy(() => import("@editor/pages/MobileScannerPage"));
const MobileSignPage = lazy(() => import("@editor/pages/MobileSignPage"));

// Import global styles
import "@editor/styles/tailwind.css";
import "@editor/styles/cookieconsent.css";
import "@editor/styles/index.css";

// Import file ID debugging helpers (development only)
import "@editor/utils/fileIdSafety";

function TauriBackendGate({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(() => !isTauri());

  useEffect(() => {
    if (!isTauri()) return;
    let cancelled = false;
    const pollPort = async () => {
      while (!cancelled) {
        try {
          const port = await invoke<number | null>("get_backend_port");
          if (port && port > 0) {
            window.STIRLING_PDF_API_BASE_URL = `http://localhost:${port}`;
            if (!cancelled) setReady(true);
            return;
          }
        } catch {
          // Backend still starting; keep polling
        }
        await new Promise((r) => setTimeout(r, 200));
      }
    };
    void pollPort();
    return () => {
      cancelled = true;
    };
  }, []);

  if (!ready) return <LoadingFallback />;
  return <>{children}</>;
}

function TauriOpenedFilesBridge() {
  const { actions } = useFileActions();

  useEffect(() => {
    if (!isTauri()) return;
    let disposed = false;

    const loadQueuedFiles = async () => {
      try {
        const paths = await invoke<string[]>("pop_opened_files");
        if (disposed || !paths || paths.length === 0) return;
        const files: File[] = [];
        for (const p of paths) {
          try {
            const bytes = await readFile(p);
            const name = p.split(/[/\\]/).pop() || "document.pdf";
            files.push(new File([bytes], name, { type: "application/pdf" }));
          } catch (err) {
            console.error("Failed to open file:", p, err);
          }
        }
        if (!disposed && files.length > 0) {
          await actions.addFiles(files);
        }
      } catch (err) {
        console.error("Failed to read opened files:", err);
      }
    };

    void loadQueuedFiles();
    let unlisten: (() => void) | undefined;
    void listen("files-changed", () => {
      void loadQueuedFiles();
    }).then((fn) => {
      if (disposed) fn();
      else unlisten = fn;
    });

    return () => {
      disposed = true;
      unlisten?.();
    };
  }, [actions]);

  return null;
}

export default function App() {
  return (
    <TauriBackendGate>
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          {/* Mobile scanner route - no backend needed, pure P2P WebRTC */}
          <Route
            path="/mobile-scanner"
            element={
              <PublicRouteProviders>
                <MobileScannerPage />
              </PublicRouteProviders>
            }
          />

          {/* Mobile signature drawing - reached from the Sign tool QR code */}
          <Route
            path="/mobile-sign"
            element={
              <PublicRouteProviders>
                <MobileSignPage />
              </PublicRouteProviders>
            }
          />

          {/* The app, under a shared frame so the rail renders once outside it. */}
          <Route
            element={
              <PlatformProviders>
                <AppFrame />
              </PlatformProviders>
            }
          >
            {/* Everything else is the editor. */}
            <Route
              path="*"
              element={
                <AppProviders>
                  <TauriOpenedFilesBridge />
                  <AppLayout>
                    <AppRoot />
                    <Onboarding />
                  </AppLayout>
                </AppProviders>
              }
            />
          </Route>
        </Routes>
      </Suspense>
    </TauriBackendGate>
  );
}
