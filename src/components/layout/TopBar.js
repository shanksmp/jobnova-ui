"use client";

export default function TopBar() {
  function openSidebar() {
    window.dispatchEvent(new CustomEvent("jobnova:openSidebar"));
  }

  return (
    <div className="h-14 flex items-center justify-between px-4">
      <button
        onClick={openSidebar}
        className="h-9 w-9 rounded-lg border flex items-center justify-center"
        aria-label="Open menu"
      >
        ☰
      </button>

      <div className="font-semibold">JobNova</div>

      <div className="h-9 w-9" />
    </div>
  );
}
