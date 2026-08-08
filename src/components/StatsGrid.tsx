import CustomLoader from "@/customs/CustomLoader";
import { getData } from "@/services/services";
import { useQuery } from "@tanstack/react-query";
import { Building2, Users, Home, FolderKanban, TrendingUp, TrendingDown } from "lucide-react";

// const stats = [
//   {
//     label: "إجمالي العقارات",
//     value: "1,248",
//     change: "+12%",
//     trend: "up" as const,
//     icon: Building2,
//     gradient: "stat-gradient-blue",
//   },
//   {
//     label: "العملاء المحتملين",
//     value: "364",
//     change: "+28%",
//     trend: "up" as const,
//     icon: Users,
//     gradient: "stat-gradient-amber",
//   },
//   {
//     label: "الوحدات المباعة",
//     value: "89",
//     change: "+5%",
//     trend: "up" as const,
//     icon: Home,
//     gradient: "stat-gradient-green",
//   },
//   {
//     label: "المشاريع النشطة",
//     value: "23",
//     change: "-2%",
//     trend: "down" as const,
//     icon: FolderKanban,
//     gradient: "stat-gradient-purple",
//   },
// ];

const StatsGrid = () => {
  const { data: res, isLoading } = useQuery({
    queryKey: ["card_statistics"],
    queryFn: () => getData("/dashboard/card_statistics")
  })
  const { CARD_STATISTICS = [] } = res || {};
  return (
    <>
      {isLoading ? <CustomLoader text="جاري تحميل الاحصائيات" /> :
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CARD_STATISTICS.map((card_statics) => <div key={card_statics._id}>
            <div
              key={card_statics?.title}
              className="glass-card rounded-xl p-5 animate-fade-in"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{card_statics?.title}</p>
                  <p className="text-3xl font-heading font-bold text-foreground">{card_statics?.count}</p>
                </div>

                <div className={`w-12 h-12 rounded-xl 
              ${card_statics.title === "إجمالي العقارات" && "bg-gradient-to-br from-blue-500 to-blue-700"}
              ${card_statics.title === "العملاء المحتملين" && "bg-gradient-to-br from-amber-500 to-amber-700"}
              ${card_statics.title === "الوحدات المباعة" && "bg-gradient-to-br from-green-500 to-green-700"}
              ${card_statics.title === "المشاريع النشطة" && "bg-gradient-to-br from-purple-500 to-purple-700"}
              flex items-center justify-center`}>
                  {card_statics.title === "إجمالي العقارات" && <Building2 className="w-6 h-6 text-primary-foreground" />}
                  {card_statics.title === "العملاء المحتملين" && <Users className="w-6 h-6 text-primary-foreground" />}
                  {card_statics.title === "الوحدات المباعة" && <Home className="w-6 h-6 text-primary-foreground" />}
                  {card_statics.title === "المشاريع النشطة" && <FolderKanban className="w-6 h-6 text-primary-foreground" />}
                </div>
              </div>

            </div>

          </div>)}
        </div>
      }</>
  );
};

export default StatsGrid;
