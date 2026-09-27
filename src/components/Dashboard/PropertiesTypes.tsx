

import CustomLoader from "@/customs/CustomLoader";
import EmptyBox from "@/customs/EmptyBox";
import { getData } from "@/services/services";
import { useQuery } from "@tanstack/react-query";
import { Building2 } from "lucide-react";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";
const COLORS = [
    "hsl(215, 80%, 52%)",
    "hsl(30, 85%, 55%)",
    "hsl(152, 60%, 42%)",
    "hsl(280, 60%, 55%)",
];
const PropertiesTypes = () => {
    const { data: resPieData, isLoading: pieLoading, isError } = useQuery({
        queryKey: ["property_types_statics"],
        queryFn: () => getData("/dashboard/property_types_statics")
    })

    const { propertyTypesStatics = [] } = resPieData || {}
    return (
        pieLoading ? <CustomLoader text="جارى تحميل أنواع العقارات" /> : propertyTypesStatics.length === 0 && !pieLoading && !isError ?
            <EmptyBox icon={<Building2 className="w-10 h-10 text-muted-foreground/50" />} title="لا توجد أنواع للعقارات" /> :
            <div className="glass-card rounded-xl p-5 animate-fade-in" style={{ animationDelay: "500ms" }}>
                <h3 className="font-heading font-semibold text-lg mb-4 text-foreground">أنواع العقارات</h3>
                <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                        <Pie
                            data={propertyTypesStatics}
                            cx="50%"
                            cy="50%"
                            innerRadius={55}
                            outerRadius={80}

                            dataKey="percentage"
                            stroke="none"
                        >
                            {propertyTypesStatics.map((_, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip contentStyle={{ fontFamily: "Tajawal", borderRadius: "0.75rem" }} />
                    </PieChart>
                </ResponsiveContainer>
                <div className="grid grid-cols-2 gap-2 mt-2">
                    {propertyTypesStatics.map((item, i) => (
                        <div key={item._id} className="flex items-center gap-2 text-sm">
                            <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: COLORS[i] }} />
                            <span className="text-muted-foreground">{item.title}</span>
                            <span className="font-semibold text-foreground mr-auto">{item.percentage}%</span>
                        </div>
                    ))}
                </div>
            </div>
    )
}

export default PropertiesTypes