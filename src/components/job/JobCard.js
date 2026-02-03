import Link from "next/link";
import { MotionDiv, MotionButton } from "@/components/ui/Motion";
import MatchRing from "./MatchRing";

export default function JobCard({ job, onToggleLike, onApply }) {
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      whileHover={{ y: -2 }}
      className="bg-white rounded-3xl p-6 mb-5 border border-gray-200
      shadow-[0_10px_30px_rgba(0,0,0,0.06)]
      hover:shadow-[0_14px_40px_rgba(0,0,0,0.08)]
      transition-shadow"
    >
      {/* Mobile: stack | Desktop: side-by-side */}
      <div className="flex flex-col sm:flex-row sm:items-start gap-6">
        {/* Match ring */}
        <div className="flex-shrink-0">
          <MatchRing
            value={job.match}
            size={78}
            stroke={6}
            durationMs={900}
            trackClassName="text-gray-100"
            progressClassName="text-yellow-400"
          />
        </div>

        {/* Right content */}
        <div className="flex-1 min-w-0">
          {/* Header row */}
          <div className="flex items-start justify-between gap-4">
            {/* Clickable job details block */}
            <div className="min-w-0">
              <Link href={`/jobs/${job.id}`} className="block">
                <h3 className="text-2xl font-semibold leading-tight text-gray-900 hover:underline break-words">
                  {job.title}
                </h3>

                <div className="mt-2 flex items-center gap-2 text-sm text-gray-500">
                  <span className="text-purple-600">▮</span>
                  <span className="truncate">{job.company}</span>
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-gray-600">
                  <span className="flex items-center gap-2">
                    <span>📍</span>
                    <span className="break-words">{job.location}</span>
                  </span>

                  <span className="text-purple-500">•</span>

                  <span className="flex items-center gap-2">
                    <span>📶</span>
                    <span className="break-words">{job.workMode}</span>
                  </span>
                </div>
              </Link>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 sm:gap-3 pt-1 flex-shrink-0">
              <MotionButton
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="text-gray-400 hover:text-gray-700 transition cursor-pointer text-2xl h-11 w-11 flex items-center justify-center rounded-full hover:bg-gray-50"
                title="Share"
              >
                🔗
              </MotionButton>

              <MotionButton
                type="button"
                onClick={() => onToggleLike?.(job.id)}
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.95 }}
                className={`
                  h-11 w-11
                  flex items-center justify-center
                  text-2xl
                  rounded-full
                  transition cursor-pointer
                  ${job.liked
                    ? "text-purple-600 bg-purple-50"
                    : "text-gray-400 hover:text-gray-700 hover:bg-gray-50"}
                `}
                title={job.liked ? "Unlike" : "Like"}
              >
                {job.liked ? "♥" : "♡"}
              </MotionButton>
            </div>
          </div>

          {/* Bottom section */}
          <div className="mt-5 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-4 items-end">
            <div className="min-w-0">
              {/* Tags */}
              <div className="flex flex-wrap gap-3">
                {job.tags?.map((t) => (
                  <Tag key={t} label={t} />
                ))}
              </div>

              <div className="mt-5 h-px w-full bg-gray-100" />

              {/* Posted + applicants */}
              <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-gray-500">
                <span className="px-4 py-2 rounded-full bg-purple-50 text-purple-700 text-sm whitespace-nowrap">
                  {job.posted}
                </span>
                <span className="whitespace-nowrap">{job.applicants} applicants</span>
              </div>
            </div>

            {/* Buttons — responsive so they don't break on mobile */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
              <MotionButton
                type="button"
                whileHover={{ scale: job.applied ? 1 : 1.03 }}
                whileTap={{ scale: job.applied ? 1 : 0.97 }}
                onClick={() => onApply?.(job.id)}
                disabled={job.applied}
                className={`h-11 w-full sm:w-auto px-7 rounded-full border text-base font-medium transition
                  ${job.applied
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed border-gray-200"
                    : "bg-white text-gray-900 border-gray-300 hover:bg-gray-50 cursor-pointer"}
                `}
              >
                {job.applied ? "Applied" : "Apply"}
              </MotionButton>

              <MotionButton
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="h-11 w-full sm:w-auto px-7 rounded-full bg-lime-400 text-black text-base font-semibold hover:bg-lime-300 transition cursor-pointer"
              >
                Mock Interview
              </MotionButton>
            </div>
          </div>
        </div>
      </div>
    </MotionDiv>
  );
}

function Tag({ label }) {
  return (
    <span className="px-4 py-2 rounded-full border border-gray-200 bg-white text-sm text-gray-700 whitespace-nowrap">
      {label}
    </span>
  );
}
