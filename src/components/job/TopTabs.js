"use client";

export default function TopTabs({ activeTab, onChange, counts }) {
  return (
    <div className="flex items-center gap-6 mb-6">
      <Tab
        label="Matched"
        active={activeTab === "matched"}
        onClick={() => onChange("matched")}
      />
      <Tab
        label="Liked"
        count={counts?.liked ?? 0}
        active={activeTab === "liked"}
        onClick={() => onChange("liked")}
      />
      <Tab
        label="Applied"
        count={counts?.applied ?? 0}
        active={activeTab === "applied"}
        onClick={() => onChange("applied")}
      />
    </div>
  );
}

function Tab({ label, count, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium transition
        ${
          active
            ? "bg-purple-100 text-purple-700"
            : "text-gray-600 hover:text-gray-900"
        }
      `}
    >
      {label}
      {typeof count === "number" && label !== "Matched" && (
        <span className="flex items-center justify-center w-5 h-5 rounded-full bg-lime-400 text-xs font-semibold text-black">
          {count}
        </span>
      )}
    </button>
  );
}
