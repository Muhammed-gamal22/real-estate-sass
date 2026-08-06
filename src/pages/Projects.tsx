import DashboardSidebar from "@/components/DashboardSidebar";
import DashboardHeader from "@/components/DashboardHeader";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Plus, Calendar, MapPin, Building2, Users } from "lucide-react";
import { useDispatch } from "react-redux";
import AddNewProject from "@/modals/AddNewProject";
import Project from "./Projects/Project";
import { useQuery } from "@tanstack/react-query";
import { getData } from "@/services/services";
import { useModalStore } from "@/store/models/model-store";
import CustomButton from "@/customs/Button";
import { useState } from "react";
import CustomLoader from "@/customs/CustomLoader";
import EmptyBox from "@/customs/EmptyBox";
// const projects = [
//   { id: 1, name: "مشروع واحة النرجس", location: "الرياض، حي النرجس", units: 120, sold: 89, progress: 74, status: "قيد التنفيذ", startDate: "2024-01", endDate: "2025-06", manager: "م. خالد العمري", budget: "45,000,000" },
//   { id: 2, name: "أبراج الروضة السكنية", location: "جدة، حي الروضة", units: 200, sold: 156, progress: 92, status: "قيد التنفيذ", startDate: "2023-06", endDate: "2025-03", manager: "م. سعد الحربي", budget: "120,000,000" },
//   { id: 3, name: "مجمع الشاطئ التجاري", location: "الدمام، حي الشاطئ", units: 50, sold: 12, progress: 35, status: "قيد التنفيذ", startDate: "2024-08", endDate: "2026-12", manager: "م. فيصل الغامدي", budget: "80,000,000" },
//   { id: 4, name: "فلل حي الياسمين", location: "الرياض، حي الياسمين", units: 30, sold: 30, progress: 100, status: "مكتمل", startDate: "2022-01", endDate: "2024-06", manager: "م. عبدالله السلمان", budget: "25,000,000" },
//   { id: 5, name: "مشروع بوابة مكة", location: "مكة المكرمة، الشوقية", units: 80, sold: 5, progress: 15, status: "تخطيط", startDate: "2025-01", endDate: "2027-06", manager: "م. ناصر القحطاني", budget: "60,000,000" },
// ];
const Projects = () => {
  const { openProjectModal } = useModalStore();
  const [projectId, setProjectId] = useState("")
  const [pageIndex, setPageIndex] = useState(0);
  const pageSize = 2;
  const { data: resData, isLoading, isError } = useQuery({
    queryKey: ['projects', pageIndex, pageSize],
    queryFn: () => getData("/projects", {
      page: pageIndex + 1,
      limit: pageSize,
    }),
  })
  const projects = resData?.projects || []
  const totalPages = resData?.pages || 0;
  const { data: projectStaticsRes } = useQuery({
    queryKey: ["project-statics"],
    queryFn: () => getData("/projects/get-project-statics")
  })
  const projectStatics = projectStaticsRes?.projectStatics || []



  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-heading font-bold text-foreground">إدارة المشاريع</h2>
            <p className="text-sm text-muted-foreground mt-1">{projects.length} مشاريع</p>
          </div>
          <CustomButton onClick={() => openProjectModal()} className="gap-2">
            <Plus className="w-4 h-4" />
            مشروع جديد
          </CustomButton>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {projectStatics.map((projectStatic) => (
            <div className="glass-card gap-2 rounded-xl p-4 text-center">
              <p className="text-xl font-heading font-bold text-foreground">{projectStatic.label}</p>
              <p className={`text-md ${projectStatic.color}`} key={projectStatic.value}>{projectStatic.value}</p>
            </div>
          ))}
        </div>


        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {projects.map((project) => (
            <Project setProjectId={setProjectId} project={project} />
          ))}
        </div>
        {isLoading && !isError && (
          <div className="col-span-2">
            <CustomLoader text="جاري تحميل المشاريع..." />
          </div>
        )}
        {
          projects.length === 0 && !isLoading && !isError && (
            <EmptyBox icon={<Building2 className="w-10 h-10 text-muted-foreground/50" />} title="لا توجد مشاريع" />
          )
        }
        {projects.length > 0 && <div className="flex p-2 gap-3 items-center">
          <CustomButton
            className="!bg-muted text-black disabled:!cursor-not-allowed"
            disabled={pageIndex === 0}
            onClick={() =>
              setPageIndex(pageIndex - 1)
            } >
            Prev
          </CustomButton>
          <span>
            Page {pageIndex + 1} / {totalPages}
          </span>

          <CustomButton
            disabled={pageIndex + 1 >= totalPages}
            onClick={() =>
              setPageIndex(pageIndex + 1)
            }
          >
            Next
          </CustomButton>
        </div>}
      </div>
      <AddNewProject projectId={projectId} />
    </>
  );
};

export default Projects;
