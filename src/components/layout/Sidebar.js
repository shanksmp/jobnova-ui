"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MotionDiv, MotionButton } from "@/components/ui/Motion";

const nav = [
  { label: "Jobs", href: "/", icon: "💼" },
  { label: "AI Mock Interview", href: "/mock", icon: "🤖" },
  { label: "Resume", href: "/resume", icon: "📄" },
  { label: "Profile", href: "/profile", icon: "👤" },
  { label: "Setting", href: "/settings", icon: "⚙️" },
  { label: "Subscription", href: "/subscription", icon: "💳" },
  { label: "Extra Credits", href: "/credits", icon: "⭐" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="h-screen sticky top-0 p-6 flex flex-col">
      {/* Brand */}
      <div className="flex items-center">
        <MotionButton
        className="transition-transform cursor-pointer hover:scale-105 focus:scale-95">
  <Image
    src="/images/LOGO@2x.png"
    alt="Company Logo"
    width={140}
    height={40}
    priority
  />
  </MotionButton>
</div>


      {/* Nav */}
      <nav className="mt-6 space-y-2">
        {nav.map((item) => {
          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition
                ${
                  active
                    ? "bg-purple-100 text-purple-700"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
            >
              <span className="text-gray-500">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Push the upgrade card to the bottom */}
      <div className="mt-auto pb-20 pt-6">
        <UpgradeCard />
      </div>
    </aside>
  );
}

function UpgradeCard() {
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="relative overflow-hidden rounded-2xl p-5 text-white shadow-[0_18px_40px_rgba(124,58,237,0.25)]
                 bg-gradient-to-br from-purple-500 via-fuchsia-500 to-indigo-500"
    >
      {/* soft glow */}
      <div className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-white/20 blur-2xl" />

      <div className="relative">
        <div className="text-sm font-semibold">Upgrade Your Plan</div>
        <div className="mt-1 text-xs text-white/90">
          Boost your success rate now!
        </div>

        <MotionButton
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="mt-4 w-full h-10 rounded-xl bg-white text-gray-900 text-sm font-semibold
                     hover:bg-white/90 transition"
          type="button"
          onClick={() => {
            // route wherever your subscription page is
            window.location.href = "/subscription";
          }}
        >
          Subscription
        </MotionButton>
      </div>
    </MotionDiv>
  );
}
