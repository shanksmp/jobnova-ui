"use client";

import { useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MotionDiv, MotionButton } from "@/components/ui/Motion";
import MatchRing from "./MatchRing";

function InfoItem({ icon, text }) {
  return (
    <div className="flex items-center gap-3 text-sm text-gray-600">
      <span className="text-gray-400">{icon}</span>
      <span>{text}</span>
    </div>
  );
}

/**
 * Props:
 * - job: required
 * - onToggleLike?: (jobId) => void
 * - onApply?: (jobId) => void
 *
 * job fields used:
 * id, title, company, location, workMode, posted, match, applicants, tags, liked, applied
 */
export default function JobDetailsView({ job, onToggleLike, onApply }) {
  const pathname = usePathname();

  const shareUrl = useMemo(() => {
    if (typeof window === "undefined") return pathname || "";
    return `${window.location.origin}${pathname || ""}`;
  }, [pathname]);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch (e) {
      window.open(shareUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="space-y-6">
      {/* Top bar */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link href="/" aria-label="Back" className="inline-block">
            <MotionDiv
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              className="h-12 w-12 rounded-full bg-white border border-gray-200 flex items-center justify-center
                         hover:bg-gray-100 transition-all duration-150 cursor-pointer
                         text-2xl font-semibold"
            >
              ←
            </MotionDiv>
          </Link>

          <div className="px-4 py-2 rounded-full bg-purple-100 text-purple-700 text-sm font-medium">
            {job.applicants} applicants
          </div>
        </div>

        <div className="flex items-center gap-3">
          <MotionButton
            type="button"
            onClick={handleShare}
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.9 }}
            className="h-12 w-12 rounded-full bg-white border border-gray-200 hover:bg-gray-50 transition
                       cursor-pointer text-2xl flex items-center justify-center"
            title="Share"
          >
            ↗
          </MotionButton>

          {/* ✅ Like button FIXED */}
          <MotionButton
            type="button"
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.8 }}
            onClick={() => onToggleLike?.(job.id)}
            className="h-12 w-12 rounded-full bg-white border border-gray-200 hover:bg-gray-50 transition cursor-pointer text-3xl flex items-center justify-center"
            title="Like"
          >
            {job.liked ? "♥" : "♡"}
          </MotionButton>

          {/* ✅ Apply button FIXED */}
          <MotionButton
            type="button"
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.93 }}
            onClick={() => onApply?.(job.id)}
            className="h-12 px-6 rounded-full bg-black text-white text-sm font-semibold hover:bg-gray-900 transition cursor-pointer"
          >
            {job.applied ? "Applied" : "Apply Now"}
          </MotionButton>
        </div>
      </div>

      {/* Main card */}
      <MotionDiv
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="bg-white rounded-3xl border border-gray-200 shadow-[0_10px_30px_rgba(0,0,0,0.06)] overflow-hidden"
      >
        {/* Header section */}
        <div className="p-7">
          <div className="flex items-start justify-between gap-6">
            {/* Left header */}
            <div className="flex items-start gap-5">
              {/* Logo */}
              <div className="h-16 w-16 rounded-2xl bg-gray-100 border border-gray-200" />

              <div>
                {/* Posted pill */}
                <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-gray-100 text-xs text-gray-600">
                  {job.posted ?? "2 hours ago"}
                </div>

                {/* Title */}
                <h1 className="mt-3 text-3xl font-semibold text-gray-900">
                  {job.title}
                </h1>

                {/* Company name */}
                <div className="mt-2 text-sm text-gray-500">
                  {job.company ?? "Company name"}
                </div>

                {/* Location line */}
                <div className="mt-3 flex items-center gap-3 text-sm text-gray-600">
                  <span className="flex items-center gap-2">
                    <span className="text-gray-400">📍</span>
                    <span>{job.location}</span>
                  </span>

                  <span className="text-purple-500">•</span>

                  <span className="flex items-center gap-2">
                    <span className="text-gray-400">🕒</span>
                    <span>3 days ago</span>
                  </span>

                  <span className="text-purple-500">•</span>

                  <span className="flex items-center gap-2">
                    <span className="text-gray-400">📶</span>
                    <span>{job.workMode}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Right header: match ring */}
            <MatchRing
              value={job.match}
              size={86}
              stroke={6}
              durationMs={900}
              trackClassName="text-gray-100"
              progressClassName="text-lime-400"
            />
          </div>

          {/* Info grid */}
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-4 gap-x-12">
            <InfoItem icon="🌎" text="United States" />
            <InfoItem icon="💼" text="Internship" />
            <InfoItem icon="🖥️" text={job.workMode ?? "Remote"} />
            <InfoItem icon="⏱️" text={job.tags?.[1] ?? "5+ years exp"} />
            <InfoItem icon="💰" text={job.tags?.[3] ?? "$90K/yr – $130K/yr"} />
            <InfoItem icon="📊" text={job.tags?.[2] ?? "Mid Level"} />
          </div>

          <div className="mt-7 h-px w-full bg-gray-100" />

          {/* Description */}
          <p className="mt-6 text-sm leading-6 text-gray-600">
            Job description Job description Job description Job description Job
            description Job description Job description Job description. Job
            description Job description Job description Job description Job
            description Job description.
          </p>
        </div>

        {/* Green promo box */}
        <div className="px-7 pb-7">
          <div className="rounded-3xl bg-lime-300 p-7">
            <div className="flex items-start gap-5">
              <div className="h-12 w-12 rounded-2xl bg-lime-200 flex items-center justify-center text-2xl">
                🤖
              </div>

              <div className="flex-1">
                <div className="text-xl font-semibold text-gray-900">
                  Maximize your interview success
                </div>

                <div className="mt-2 text-sm text-gray-800/80">
                  Our platform simulates real interview scenarios, helping you
                  refine your responses and boost your confidence.
                </div>

                <div className="mt-6 h-px w-full bg-black/10" />

                <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">
                      Job-Specific Simulations:
                    </div>
                    <div className="mt-2 text-sm text-gray-800/80">
                      Practice with questions tailored to your target role,
                      ensuring relevance and preparation.
                    </div>
                  </div>

                  <div>
                    <div className="font-semibold text-gray-900 text-sm">
                      Actionable Feedback
                    </div>
                    <div className="mt-2 text-sm text-gray-800/80">
                      Get detailed analysis of your responses and practical,
                      step-by-step improvement suggestions.
                    </div>
                  </div>

                  <div className="flex flex-col justify-between">
                    <div>
                      <div className="font-semibold text-gray-900 text-sm">
                        Boost Success Rates:
                      </div>
                      <div className="mt-2 text-sm text-gray-800/80">
                        Perfect your interview skills and increase your chances
                        of landing the job you want.
                      </div>
                    </div>

                    <div className="mt-5 flex justify-end">
                      <MotionButton
                        type="button"
                        whileHover={{ scale: 1.06 }}
                        whileTap={{ scale: 0.94 }}
                        className="h-11 px-6 rounded-full bg-black text-white text-sm font-semibold hover:bg-gray-900 transition cursor-pointer"
                      >
                        Start Interview
                      </MotionButton>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Responsibilities + Benefits + Company (your original code) */}
        <div className="px-7 pb-7">
          <div className="mt-2 text-xl font-semibold">Responsibilities</div>

          <ul className="mt-4 list-disc pl-6 text-sm text-gray-700 space-y-3">
            <li>
              Collaborate with product management and engineering to deliver
              high-quality UX solutions.
            </li>
            <li>
              Work in a fast-paced environment with rapid iteration and
              feedback.
            </li>
            <li>
              Communicate complex design ideas clearly to multiple stakeholders.
            </li>
            <li>Use research and data to inform design decisions.</li>
          </ul>

          <div className="mt-8 h-px w-full bg-gray-100" />

          {/* Benefits */}
          <div className="mt-8">
            <div className="text-xl font-semibold">Benefits</div>

            <p className="mt-2 text-sm text-gray-600">
              We believe happy team members create amazing work. Here’s what we
              offer:
            </p>

            <ul className="mt-4 list-disc pl-6 text-sm text-gray-700 space-y-3">
              <li>
                <span className="font-semibold">Remote Flexibility:</span> Work
                from anywhere.
              </li>
              <li>
                <span className="font-semibold">Equity Options:</span> Stock
                options after 6 months.
              </li>
              <li>
                <span className="font-semibold">Meal Vouchers:</span> Daily meal
                allowance.
              </li>
              <li>
                <span className="font-semibold">Health Coverage:</span>{" "}
                Comprehensive medical benefits.
              </li>
              <li>
                <span className="font-semibold">Birthday Bliss:</span> Extra day
                off for your birthday.
              </li>
              <li>
                <span className="font-semibold">Mental Wellness:</span> Free
                access to wellness platforms.
              </li>
            </ul>

            <div className="mt-8 h-px w-full bg-gray-100" />
          </div>

          {/* Company */}
          <div className="mt-8">
            <div className="text-xl font-semibold">Company</div>

            <div className="mt-4 flex items-start gap-4">
              <div className="h-16 w-16 rounded-2xl bg-gray-100 border border-gray-200" />

              <div>
                <div className="text-lg font-semibold">{job.company}</div>

                <div className="mt-2 text-sm text-gray-600">
                  Founded in 1979 • {job.location} • 1001–5000 employees
                </div>

                <div className="mt-3 flex gap-3">
                  <button
                    type="button"
                    className="h-10 w-10 rounded-xl bg-gray-100 border border-gray-200 cursor-pointer hover:bg-gray-200 transition"
                  >
                    X
                  </button>
                  <button
                    type="button"
                    className="h-10 w-10 rounded-xl bg-gray-100 border border-gray-200 cursor-pointer hover:bg-gray-200 transition"
                  >
                    in
                  </button>
                </div>
              </div>
            </div>

            <p className="mt-5 text-sm text-gray-600">
              Company overview text explaining what the organization does and
              how this role fits into the broader mission.
            </p>
          </div>
        </div>
      </MotionDiv>
    </div>
  );
}
