export default function PromoPanel() {
  return (
    <div className="h-full">
      <div className="rounded-2xl border bg-white p-5">
        {/* Header */}
        <div className="flex items-start gap-3 mb-4">
          <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center">
            ✨
          </div>
          <div>
            <h3 className="font-semibold text-sm">
              Ace Your Interviews with AI-Powered Mock Sessions!
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              Struggling with interview nerves or unsure how to prepare? Let our
              cutting-edge AI mock interviews help you shine!
            </p>
          </div>
        </div>

        {/* Body */}
        <div className="text-sm font-semibold mb-3">
          Why Choose Our AI Mock Interviews?
        </div>

        <ul className="space-y-3 text-xs text-gray-600">
          <li>
            <div className="font-semibold text-gray-800 mb-1">
              Job-Specific Simulations:
            </div>
            <div>
              Practice with questions tailored to your target role, ensuring
              relevance and preparation.
            </div>
          </li>

          <li>
            <div className="font-semibold text-gray-800 mb-1">
              Actionable Feedback:
            </div>
            <div>
              Get detailed analysis of your responses and practical,
              step-by-step improvement suggestions.
            </div>
          </li>

          <li>
            <div className="font-semibold text-gray-800 mb-1">
              Boost Success Rates:
            </div>
            <div>
              Perfect your interview skills and increase your chances of landing
              the job you want.
            </div>
          </li>
        </ul>

        {/* CTA */}
        <button className="mt-6 w-full rounded-xl bg-gray-900 text-white text-sm font-medium py-3 hover:bg-black transition">
          Mock Interview
        </button>
      </div>
    </div>
  );
}
