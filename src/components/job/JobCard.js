export default function JobCard({ job, onToggleLike, onApply }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border mb-6">
      <div className="flex items-start gap-6">
        {/* Match ring */}
        <div className="flex-shrink-0">
          <div className="w-16 h-16 rounded-full border-4 border-yellow-400 flex items-center justify-center text-sm font-semibold">
            {job.match}%
          </div>
          <div className="text-xs text-center mt-1 text-gray-600">Match</div>
        </div>

        {/* Job info */}
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-lg font-semibold">{job.title}</h3>
              <p className="text-sm text-gray-500">{job.company}</p>
            </div>

            {/* Icons */}
            <div className="flex gap-3 text-gray-400">
              <button
                type="button"
                className="hover:text-gray-700"
                title="Share"
              >
                🔗
              </button>

              <button
                type="button"
                onClick={() => onToggleLike(job.id)}
                className={`transition ${
                  job.liked ? "text-purple-600" : "hover:text-gray-700"
                }`}
                title={job.liked ? "Unlike" : "Like"}
              >
                {job.liked ? "♥" : "♡"}
              </button>
            </div>
          </div>

          {/* Location */}
          <div className="flex items-center gap-3 text-sm text-gray-500 mt-2">
            <span>📍 {job.location}</span>
            <span>•</span>
            <span>{job.workMode}</span>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-4">
            {job.tags.map((t) => (
              <Tag key={t} label={t} />
            ))}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between mt-5">
            <div className="flex items-center gap-3 text-sm text-gray-500">
              <span className="px-3 py-1 rounded-full bg-purple-50 text-purple-700 text-xs">
                {job.posted}
              </span>
              <span>{job.applicants} applicants</span>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={() => onApply(job.id)}
                disabled={job.applied}
                className={`px-4 py-2 rounded-full border text-sm font-medium transition
                  ${
                    job.applied
                      ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                      : "hover:bg-gray-50"
                  }
                `}
              >
                {job.applied ? "Applied" : "Apply"}
              </button>

              <button className="px-4 py-2 rounded-full bg-lime-400 text-black text-sm font-semibold hover:bg-lime-300">
                Mock Interview
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Tag({ label }) {
  return (
    <span className="px-3 py-1 rounded-full border text-xs text-gray-600">
      {label}
    </span>
  );
}
