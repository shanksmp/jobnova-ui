import Sidebar from "./Sidebar";
import PromoPanel from "./PromoPanel";
import SidebarDrawer from "./SidebarDrawer";
import TopBar from "./TopBar";

export default function DashboardLayout({ children, rightPanel }) {
  const RightPanel = rightPanel ?? <PromoPanel />;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile top bar */}
      <div className="lg:hidden sticky top-0 z-30 bg-white shadow-sm">
        <TopBar />
      </div>

      {/* Desktop/Tablet grid */}
      <div className="min-h-screen lg:grid lg:grid-cols-[240px_1fr_340px] gap-5 p-4">
        
        {/* Desktop sidebar */}
        <aside className="hidden lg:block bg-white rounded-2xl shadow-md p-4">
          <Sidebar />
        </aside>

        {/* Main Content Panel */}
        <main className="bg-white rounded-2xl shadow-md p-5">
          {children}

          {/* Mobile right panel */}
          <div className="lg:hidden mt-6 bg-white rounded-2xl shadow-md p-4">
            {RightPanel}
          </div>
        </main>

        {/* Right Panel */}
        <aside className="hidden lg:block bg-white rounded-2xl shadow-md p-4">
          {RightPanel}
        </aside>

      </div>

      {/* Mobile sidebar drawer */}
      <SidebarDrawer />
    </div>
  );
}
