import { notFound } from "next/navigation";
import DashboardLayout from "@/components/layout/DashboardLayout";
import TopTabs from "@/components/job/TopTabs";
import JobDetailsView from "@/components/job/JobDetailsView";
import FitPanel from "@/components/layout/FitPanel"; // adjust path if yours differs
import { jobs } from "@/data/jobs";

export default async function JobDetailsPage({ params }) {
  // Next 15+: params can be async in some setups
  const { id } = await params;

  const job = jobs.find((j) => j.id === id);
  if (!job) return notFound();

  const counts = {
    liked: jobs.filter((j) => j.liked).length,
    applied: jobs.filter((j) => j.applied).length,
  };

  const activeTab = job.applied ? "applied" : job.liked ? "liked" : "matched";

  return (
    <DashboardLayout rightPanel={<FitPanel job={job} />}>
      <TopTabs activeTab={activeTab} counts={counts} hrefMode />
      <JobDetailsView job={job} />
    </DashboardLayout>
  );
}
