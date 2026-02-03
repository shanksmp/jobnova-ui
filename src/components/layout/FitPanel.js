"use client";

import MatchRing from "../job/MatchRing";

export default function FitPanel() {
  return (
    <div className="h-full">
      <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_12px_28px_rgba(0,0,0,0.5)]">
        
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            // This is the key: a strong gradient that stays colored longer
            // so it clearly reaches the "Relevant Experience" section.
            backgroundImage: `
              linear-gradient(
                to bottom,
                #dbd6ef 0%,
                #cdbeed 35%,
                #eadcff 65%,
                rgba(255,255,255,0) 75%
              )
            `,
          }}
        />

        {/* Your top-right hard blobs (kept), but moved slightly to help the "hard" feel */}
        <div
          className="pointer-events-none absolute -top-28 -right-28 h-80 w-80 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, rgba(168,85,247,0.95) 0%, rgba(199,210,254,0.55) 45%, rgba(255,255,255,0) 70%)",
          }}
        />
        <div
          className="pointer-events-none absolute -top-28 -right-6 h-72 w-72 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, rgba(88,28,135,0.70) 0%, rgba(199,210,254,0.45) 40%, rgba(255,255,255,0) 70%)",
          }}
        />

        <div className="relative p-6">
          <div className="text-[17px] font-semibold text-gray-900">
            Why is this job a good fit for me?
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <MiniStat label="Education" value={93} />
            <MiniStat label="Work Exp" value={80} />
            <MiniStat label="Skills" value={93} />
            <MiniStat label="Exp. Level" value={44} />
          </div>

          <div className="mt-5 h-px w-full bg-gray-200/70" />

          <div className="mt-5 space-y-6">
            <Section
              title="Relevant Experience"
              badge="✅"
              bullets={[
                "You have substantial experience as a UI/UX Designer, Interaction Designer, and User Research Specialist. Your role aligns with designing interaction elements relevant to user experience design for digital products.",
              ]}
            />

            <Section
              title="Seniority"
              badge="✅"
              bullets={[
                "You have amassed over eight years of relevant experience, meeting the mid-level seniority requirement for the role.",
              ]}
            />

            <Section
              title="Education"
              badge="⚠️"
              bullets={[
                "While you hold a Master's degree in Digital and Interaction Design, it doesn't strictly align with the specified fields of Computer Science, Computer Engineering, or Information Science and Technology required by the job.",
              ]}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function MiniStat({ label, value }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white/80 p-4 shadow-[0_10px_20px_rgba(0,0,0,0.05)]">
      <div className="flex items-center justify-center">
        <MatchRing
          value={value}
          size={72}
          stroke={5}
          durationMs={900}
          trackClassName="text-gray-200"
          progressClassName="text-purple-500"
        />
      </div>

      <div className="mt-2 text-center text-[13px] font-medium text-gray-800">
        {label}
      </div>
    </div>
  );
}

function Section({ title, badge, bullets }) {
  return (
    <div>
      <div className="flex items-center gap-2 text-[14px] font-semibold text-gray-900">
        <span>{title}</span>
        <span className="text-[14px]">{badge}</span>
      </div>

      <ul className="mt-3 list-disc space-y-2 pl-5 text-[13px] leading-relaxed text-gray-700">
        {bullets.map((b, idx) => (
          <li key={idx}>{b}</li>
        ))}
      </ul>
    </div>
  );
}
