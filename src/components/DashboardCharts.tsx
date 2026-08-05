import { getData } from "@/services/services";
import { useQuery } from "@tanstack/react-query";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const monthlyData = [
  { name: "يناير", مبيعات: 24, عملاء: 40 },
  { name: "فبراير", مبيعات: 18, عملاء: 32 },
  { name: "مارس", مبيعات: 32, عملاء: 45 },
  { name: "أبريل", مبيعات: 27, عملاء: 38 },
  { name: "مايو", مبيعات: 40, عملاء: 55 },
  { name: "يونيو", مبيعات: 35, عملاء: 48 },
];

// const pieData = [
//   { name: "شقق", value: 45 },
//   { name: "فيلات", value: 25 },
//   { name: "تجاري", value: 18 },
//   { name: "أراضي", value: 12 },
// ];

const COLORS = [
  "hsl(215, 80%, 52%)",
  "hsl(30, 85%, 55%)",
  "hsl(152, 60%, 42%)",
  "hsl(280, 60%, 55%)",
];

const DashboardCharts = () => {
  const { data: resData, isLoading } = useQuery({
    queryKey: ["monthly_sales_and_clients"],
    queryFn: () => getData("/dashboard/monthly_sales_and_clients")
  })
  const { data: resPieData, isLoading: pieLoading } = useQuery({
    queryKey: ["property_types_statics"],
    queryFn: () => getData("/dashboard/property_types_statics")
  })
  const { result } = resData || {}
  const { propertyTypesStatics = [] } = resPieData || {}
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
      <div className="lg:col-span-2 glass-card rounded-xl p-5 animate-fade-in" style={{ animationDelay: "400ms" }}>
        <h3 className="font-heading font-semibold text-lg mb-4 text-foreground">المبيعات والعملاء الشهرية</h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={result} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fontFamily: "Tajawal" }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                fontFamily: "Tajawal",
                borderRadius: "0.75rem",
                border: "1px solid hsl(220, 13%, 91%)",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              }}
            />
            <Bar dataKey="sales" fill="hsl(215, 80%, 52%)" radius={[6, 6, 0, 0]} />
            <Bar dataKey="clients" fill="hsl(30, 85%, 55%)" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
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
    </div>
  );
};

export default DashboardCharts;
