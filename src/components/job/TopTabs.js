"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MotionButton } from "@/components/ui/Motion";

const MotionLink = motion(Link);

export default function TopTabs({
  activeTab,
  onChange,
  counts,
  hrefMode = false,
}) {
  return (
    <div className="flex items-center gap-6 mb-6">
      <Tab
        label="Matched"
        active={activeTab === "matched"}
        onClick={() => onChange?.("matched")}
        href={hrefMode ? "/?tab=matched" : null}
      />
      <Tab
        label="Liked"
        count={counts?.liked ?? 0}
        active={activeTab === "liked"}
        onClick={() => onChange?.("liked")}
        href={hrefMode ? "/?tab=liked" : null}
      />
      <Tab
        label="Applied"
        count={counts?.applied ?? 0}
        active={activeTab === "applied"}
        onClick={() => onChange?.("applied")}
        href={hrefMode ? "/?tab=applied" : null}
      />
    </div>
  );
}

function Tab({ label, count, active, onClick, href }) {
  const cls = `flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium transition cursor-pointer
    ${active ? "bg-purple-100 text-purple-700" : "text-gray-600 hover:text-gray-900"}
  `;

  const content = (
    <>
      {label}
      {typeof count === "number" && label !== "Matched" && (
        <span className="flex items-center justify-center w-5 h-5 rounded-full bg-lime-400 text-xs font-semibold text-black">
          {count}
        </span>
      )}
    </>
  );

  const hover = { scale: 1.03 };
  const tap = { scale: 0.97 };

  // Link mode (querystring navigation)
  if (href) {
    return (
      <MotionLink
        href={href}
        className={cls}
        whileHover={hover}
        whileTap={tap}
      >
        {content}
      </MotionLink>
    );
  }

  // State mode (setActiveTab)
  return (
    <MotionButton
      type="button"
      onClick={onClick}
      className={cls}
      whileHover={hover}
      whileTap={tap}
    >
      {content}
    </MotionButton>
  );
}
