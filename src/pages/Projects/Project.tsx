import { ProjectType } from "@/types";
import { Building2, Calendar, MapPin, Users } from "lucide-react";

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



const Project = ({ project }: { project: ProjectType }) => {
    const progress =
        project.num_of_units > 0
            ? Math.round((project.num_of_sold_units / project.num_of_units) * 100)
            : 0;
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
                <span className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${statusColor[project.project_status]}`}>
                    {project.project_status}
                </span>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="bg-muted/50 rounded-lg p-2 text-center">
                    <Building2 className="w-4 h-4 text-muted-foreground mx-auto mb-1" />
                    <p className="text-sm font-heading font-bold text-foreground">{project.num_of_units}</p>
                    <p className="text-[10px] text-muted-foreground">وحدة</p>
                </div>
                <div className="bg-muted/50 rounded-lg p-2 text-center">
                    <Users className="w-4 h-4 text-muted-foreground mx-auto mb-1" />
                    <p className="text-sm font-heading font-bold text-foreground">{project.num_of_sold_units}</p>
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
                    <span className="font-heading font-bold text-foreground">{progress}%</span>
                </div>
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                    <div className={`h-full rounded-full transition-all ${progressColor(progress)}`} style={{ width: `${progress}%` }} />
                </div>
            </div>

            <div className="flex items-center justify-between mt-4 pt-3 border-t border-border">
                <span className="text-xs text-muted-foreground">المدير: {project.project_manager}</span>
                <span className="text-sm font-heading font-bold text-primary">{project.project_budget} ر.س</span>
            </div>
        </div>
    );
};

export default Project;