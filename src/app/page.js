"use client";

import { useMemo, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import TopTabs from "@/components/job/TopTabs";
import HeaderBar from "@/components/job/HeaderBar";
import JobCard from "@/components/job/JobCard";
import { useJobs } from "@/components/job/JobStore";

export default function Home() {
  const [activeTab, setActiveTab] = useState("matched");

  // ✅ shared global jobs state
  const { jobs, counts, toggleLike, toggleApplied } = useJobs();

  const visibleJobs = useMemo(() => {
    if (activeTab === "matched") return jobs;
    if (activeTab === "liked") return jobs.filter((j) => j.liked);
    if (activeTab === "applied") return jobs.filter((j) => j.applied);
    return jobs;
  }, [activeTab, jobs]);

  return (
    <DashboardLayout>
      <TopTabs activeTab={activeTab} onChange={setActiveTab} counts={counts} />
      <HeaderBar />

      {visibleJobs.map((job) => (
        <JobCard
          key={job.id}
          job={job}
          onToggleLike={toggleLike}
          onApply={toggleApplied} // currently toggles applied (on/off)
        />
      ))}
    </DashboardLayout>
  );
}
