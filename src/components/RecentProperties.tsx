import { getData } from "@/services/services";
import { useQuery } from "@tanstack/react-query";
import Property from "./Property";
import { PropertyType } from "@/types";
import { useNavigate } from "react-router-dom";

const statusColor: Record<string, string> = {
  "متاح": "bg-success/10 text-success",
  "محجوز": "bg-warning/10 text-warning",
  "مباع": "bg-destructive/10 text-destructive",
};

const RecentProperties = () => {
  const { data: resData } = useQuery({
    queryKey: ["latestProperties"],
    queryFn: () => getData("/dashboard/latest_properties")
  })
  const latestProperties = resData?.latestProperties || [];
  const navigate = useNavigate()
  const handleViewAllProperties = () => {
    navigate("properties")
  }
  return (
    <div className="animate-fade-in" style={{ animationDelay: "700ms" }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-heading font-semibold text-lg text-foreground">أحدث العقارات</h3>
        <button onClick={handleViewAllProperties} className="text-sm text-primary font-medium hover:underline">عرض الكل</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {latestProperties.map((prop: PropertyType) => (
          <Property isLatestProperties={true} {...prop} />
        ))}
      </div>
    </div>
  );
};

export default RecentProperties;
