export default function Sidebar() {
  return (
    <div className="h-full flex flex-col px-4 py-6">
      {/* Logo */}
      <div className="mb-8 text-xl font-bold">
        JobNova
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        <SidebarItem active label="Jobs" />
        <SidebarItem label="AI Mock Interview" />
        <SidebarItem label="Resume" />
        <SidebarItem label="Profile" />
        <SidebarItem label="Setting" />
        <SidebarItem label="Subscription" />
        <SidebarItem label="Extra Credits" />
      </nav>

      {/* Upgrade card */}
      <div className="mt-6 rounded-xl bg-gradient-to-b from-purple-400 to-purple-600 p-4 text-white">
        <div className="text-sm font-semibold mb-1">
          Upgrade Your Plan
        </div>
        <div className="text-xs opacity-90 mb-3">
          Boost your success rate now!
        </div>
        <button className="w-full rounded-lg bg-white text-purple-700 text-sm font-medium py-2">
          Subscription
        </button>
      </div>
    </div>
  );
}

function SidebarItem({ label, active }) {
  return (
    <div
      className={`flex items-center px-3 py-2 rounded-lg cursor-pointer text-sm font-medium
        ${active ? "bg-purple-100 text-purple-700" : "text-gray-700 hover:bg-gray-100"}
      `}
    >
      {label}
    </div>
  );
}
