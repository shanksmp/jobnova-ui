"use client";

import { useEffect, useState } from "react";
import Sidebar from "./Sidebar";

export default function SidebarDrawer() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onOpen() {
      setOpen(true);
    }
    window.addEventListener("jobnova:openSidebar", onOpen);
    return () => window.removeEventListener("jobnova:openSidebar", onOpen);
  }, []);

  function close() {
    setOpen(false);
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-40 lg:hidden">
      {/* Backdrop */}
      <button
        className="absolute inset-0 bg-black/30"
        onClick={close}
        aria-label="Close menu"
      />

      {/* Drawer */}
      <div className="absolute left-0 top-0 h-full w-[280px] bg-white border-r shadow-xl">
        <div className="h-14 flex items-center justify-between px-4 border-b">
          <div className="font-semibold">JobNova</div>
          <button
            onClick={close}
            className="h-9 w-9 rounded-lg border flex items-center justify-center"
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>

        <div className="h-[calc(100%-56px)] overflow-y-auto">
          <Sidebar />
        </div>
      </div>
    </div>
  );
}
