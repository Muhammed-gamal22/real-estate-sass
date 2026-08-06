import { Badge } from "@/components/ui/badge";
import CustomLoader from "@/customs/CustomLoader";
import EmptyBox from "@/customs/EmptyBox";
import { getData } from "@/services/services";
import { useQuery } from "@tanstack/react-query";
import { PackageOpen } from "lucide-react";
import { useNavigate } from "react-router-dom";

const stageColors: Record<string, string> = {
  "جديد": "bg-info/10 text-info border-info/20",
  "متابعة": "bg-warning/10 text-warning border-warning/20",
  "تفاوض": "bg-accent/10 text-accent border-accent/20",
  "مغلق": "bg-success/10 text-success border-success/20",
};

const RecentLeads = () => {
  const navigate = useNavigate()
  const { data: dataResponse, isLoading, isError } = useQuery({
    queryKey: ["latest_clients"],
    queryFn: () => getData("/dashboard/latest_clients")
  })
  const latestClients = dataResponse?.latestClients || [];
  const handleViewAllClients = () => {
    navigate("leads")
  }
  return (
    isLoading ? <div className="glass-card rounded-xl p-5 animate-fade-in" style={{ animationDelay: "600ms" }}>
      <CustomLoader text="جارى تحميل العملاء المحتملين" />
    </div> : latestClients.length === 0 && !isLoading && !isError ? <div className='lg:col-span-2' >
      <EmptyBox title="لا يوجد عملاء" icon={<PackageOpen className="w-10 h-10 text-muted-foreground/50" />} />
    </div> : (!isError && latestClients && latestClients.length > 0) && <div className="glass-card rounded-xl p-5 animate-fade-in" style={{ animationDelay: "600ms" }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-heading font-semibold text-lg text-foreground">أحدث العملاء المحتملين</h3>
        <button onClick={handleViewAllClients} className="text-sm text-primary font-medium hover:underline">عرض الكل</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-right py-3 px-2 text-muted-foreground font-medium">الاسم</th>
              <th className="text-right py-3 px-2 text-muted-foreground font-medium">الهاتف</th>
              <th className="text-right py-3 px-2 text-muted-foreground font-medium">العقار</th>
              <th className="text-right py-3 px-2 text-muted-foreground font-medium">الحالة</th>
              <th className="text-right py-3 px-2 text-muted-foreground font-medium">التاريخ</th>
            </tr>
          </thead>
          <tbody>
            {latestClients?.map((client) => (
              <tr key={client.client_phone} className="border-b border-border/50 hover:bg-muted/50 transition-colors">
                <td className="py-3 px-2 font-medium text-foreground">{client.client_name}</td>
                <td className="py-3 px-2 text-muted-foreground">{client.client_phone}</td>
                <td className="py-3 px-2 text-muted-foreground">{client.property_interest}</td>
                <td className="py-3 px-2">
                  <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium border ${stageColors[client.stage]}`}>
                    {client.stage}
                  </span>
                </td>
                <td className="py-3 px-2 text-muted-foreground text-xs">{new Date(client.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentLeads;
