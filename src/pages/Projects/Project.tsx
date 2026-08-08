import CustomDropdown from "@/customs/CustomDropdown";
import { deleteData } from "@/services/services";
import { useModalStore } from "@/store/models/model-store";
import { ProjectType } from "@/types";
import { DropdownMenuItem } from "@radix-ui/react-dropdown-menu";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Building2, Calendar, DotSquare, MapPin, MenuIcon, MoreHorizontal, MoreVertical, SettingsIcon, Users } from "lucide-react";
import { useState } from "react";

const statusColor: Record<string, string> = {
    "قيد التنفيذ": "bg-info/10 text-info border-info/20",
    "مكتمل": "bg-success/10 text-success border-success/20",
    "تخطيط": "bg-warning/10 text-warning border-warning/20",
    "متوقف": "bg-destructive/10 text-destructive border-destructive/20",
};

const progressColor = (val: number) => {
    if (val >= 80) return "bg-success";
    if (val >= 50) return "bg-info";
    if (val >= 25) return "bg-warning";
    return "bg-muted-foreground";
};



const Project = ({ project, setProjectId }: { project: ProjectType, setProjectId: (id: string) => void }) => {
    const [showDropDown, setShowDropDown] = useState(false)
    const queryClient = useQueryClient();
    const { openProjectModal } = useModalStore()
    const { mutate: deleteProject } = useMutation({
        mutationFn: () => deleteData(`projects/${project._id}`),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["projects"]
            })
        }
    })
    console.log(project)
    return (
        <div key={project._id} className="glass-card rounded-xl p-5 hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-start justify-between mb-3">
                <div>
                    <h3 className="font-heading font-bold text-foreground text-lg">{project.project_name}</h3>
                    <div className="flex items-center gap-1 text-muted-foreground text-sm mt-1">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{project.project_location}</span>
                    </div>
                </div>
                <div className="flex justify-center items-center gap-2">
                    <span className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${statusColor[project.project_status]}`}>
                        {project.project_status}
                    </span>

                    <span className={`px-2.5 py-1 rounded-lg text-xs font-medium border `}>
                        {project?.project_type?.label}
                    </span>
                    <div className="relative">

                        <CustomDropdown render={<MoreHorizontal className="h-4 w-4 cursor-pointer" />} content={
                            <>
                                <DropdownMenuItem>
                                    <button onClick={() => {
                                        setProjectId(project._id)
                                        openProjectModal()
                                    }} className="w-full text-right px-4 py-2 text-sm hover:bg-muted rounded-lg">
                                        تعديل
                                    </button>
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                    <button onClick={() => {
                                        deleteProject()
                                    }} className="w-full text-right px-4 py-2 text-sm hover:bg-muted rounded-lg">
                                        حذف
                                    </button>
                                </DropdownMenuItem>
                            </>
                        } />
                        {/* {showDropDown && (
                            <div className="absolute z-[9999999999] top-full px-2 py-1 -right-6 bg-card border rounded-lg shadow-lg">
                                <div className="py-1">
                                    <button onClick={() => {
                                        setProjectId(project._id)
                                        openProjectModal()
                                    }} className="w-full text-right px-4 py-2 text-sm hover:bg-muted rounded-lg">
                                        تعديل
                                    </button>
                                    <button onClick={() => { deleteProject() }} className="w-full text-right px-4 py-2 text-sm hover:bg-muted rounded-lg">
                                        حذف
                                    </button>
                                </div>
                            </div>
                        )} */}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="bg-muted/50 rounded-lg p-2 text-center">
                    <Building2 className="w-4 h-4 text-muted-foreground mx-auto mb-1" />
                    <p className="text-sm font-heading font-bold text-foreground">{project.totalUnits}</p>
                    <p className="text-[10px] text-muted-foreground">وحدة</p>
                </div>
                <div className="bg-muted/50 rounded-lg p-2 text-center">
                    <Users className="w-4 h-4 text-muted-foreground mx-auto mb-1" />
                    <p className="text-sm font-heading font-bold text-foreground">{project.soldUnits}</p>
                    <p className="text-[10px] text-muted-foreground">مباع</p>
                </div>
                <div className="bg-muted/50 rounded-lg p-2 text-center">
                    <Calendar className="w-4 h-4 text-muted-foreground mx-auto mb-1" />
                    <p className="text-sm font-heading font-bold text-foreground">{new Date(project.project_delivery_date).toLocaleDateString("ar-sa")}</p>
                    <p className="text-[10px] text-muted-foreground">التسليم</p>
                </div>
            </div>

            <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">نسبة الإنجاز</span>
                    <span className="font-heading font-bold text-foreground">{project.progress}%</span>
                </div>
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                    <div className={`h-full rounded-full transition-all ${progressColor(project.progress)}`} style={{ width: `${project.progress}%` }} />
                </div>
            </div>

            <div className="flex items-center justify-between mt-4 pt-3 border-t border-border">
                <span className="text-xs text-muted-foreground">المدير: {project.project_manager}</span>
                <span className="text-sm font-heading font-bold text-primary">{project.totalPrice} ر.س</span>
            </div>
        </div>
    );
};

export default Project;