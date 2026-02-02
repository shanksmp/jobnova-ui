import Sidebar from "./Sidebar";
import PromoPanel from "./PromoPanel";
import SidebarDrawer from "./SidebarDrawer";
import TopBar from "./TopBar";

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile top bar */}
      <div className="lg:hidden sticky top-0 z-30 bg-white border-b">
        <TopBar />
      </div>

      {/* Desktop/Tablet grid */}
      <div className="min-h-screen lg:grid lg:grid-cols-[240px_1fr_320px]">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block bg-white border-r">
          <Sidebar />
        </aside>

        {/* Main */}
        <main className="px-4 sm:px-6 py-4">
          {children}

          {/* Mobile promo goes below content */}
          <div className="lg:hidden mt-6">
            <PromoPanel />
          </div>
        </main>

        {/* Right panel only on large screens */}
        <aside className="hidden lg:block bg-gray-50 border-l px-4 py-6">
          <PromoPanel />
        </aside>
      </div>

      {/* Mobile sidebar drawer */}
      <SidebarDrawer />
    </div>
  );
}
