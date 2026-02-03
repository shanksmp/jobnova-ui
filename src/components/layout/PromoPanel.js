import { MotionDiv, MotionButton } from "@/components/ui/Motion";

export default function PromoPanel() {
  return (
    <div className="h-full">
      <MotionDiv
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.32, ease: "easeOut" }}
        className="rounded-2xl bg-white p-6">
        {/* Header */}
        <div className="flex items-start gap-4 mb-5">
          <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-lg">
            ✨
          </div>

          <div>
            <h3 className="font-semibold text-base leading-snug">
              Ace Your Interviews with AI-Powered Mock Sessions!
            </h3>

            <p className="text-sm text-gray-500 mt-2 leading-relaxed">
              Struggling with interview nerves or unsure how to prepare? Let our
              cutting-edge AI mock interviews help you shine!
            </p>
          </div>
        </div>

        {/* Section Title */}
        <div className="text-base font-semibold mb-4">
          Why Choose Our AI Mock Interviews?
        </div>

        {/* Points */}
        <ul className="space-y-5 text-sm text-gray-600">
          <li>
            <div className="font-semibold text-gray-800 mb-1.5">
              Job-Specific Simulations
            </div>
            <div className="leading-relaxed">
              Practice with questions tailored to your target role, ensuring
              relevance and preparation.
            </div>
          </li>

          <li>
            <div className="font-semibold text-gray-800 mb-1.5">
              Actionable Feedback
            </div>
            <div className="leading-relaxed">
              Get detailed analysis of your responses and practical,
              step-by-step improvement suggestions.
            </div>
          </li>

          <li>
            <div className="font-semibold text-gray-800 mb-1.5">
              Boost Success Rates
            </div>
            <div className="leading-relaxed">
              Perfect your interview skills and increase your chances of landing
              the job you want.
            </div>
          </li>
        </ul>

        {/* CTA */}
        <MotionButton
        whileHover={{scale : 1.02}}
        whileTap={{scale: 0.98}}
        className="mt-7 w-full rounded-xl bg-gray-900 text-white text-base font-medium py-3.5 hover:bg-black transition cursor-pointer">
          Mock Interview
        </MotionButton>
      </MotionDiv>
    </div>
  );
}
