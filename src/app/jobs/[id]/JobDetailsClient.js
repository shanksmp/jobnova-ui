"use client";

import { useMemo } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import TopTabs from "@/components/job/TopTabs";
import JobDetailsView from "@/components/job/JobDetailsView";
import { useJobs } from "@/components/job/JobStore";

export default function JobDetailsClient({ jobId }) {
  const { jobs, counts, toggleLike, toggleApplied } = useJobs();

  const job = useMemo(() => {
    return jobs.find((j) => String(j.id) === String(jobId));
  }, [jobs, jobId]);

  const activeTab = job?.applied ? "applied" : job?.liked ? "liked" : "matched";

  if (!job) return null;

  return (
    <DashboardLayout>
      <TopTabs activeTab={activeTab} counts={counts} hrefMode />
      <JobDetailsView job={job} onToggleLike={toggleLike} onApply={toggleApplied} />
    </DashboardLayout>
  );
}
