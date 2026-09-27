import { useQuery } from '@tanstack/react-query';
import { getData } from '@/services/services'
import { BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import CustomLoader from '@/customs/CustomLoader';
import EmptyBox from '@/customs/EmptyBox';
import { LineChart } from 'lucide-react';
const SalesAndClients = () => {
    const { data: resData, isLoading, isError } = useQuery({
        queryKey: ["monthly_sales_and_clients"],
        queryFn: () => getData("/dashboard/monthly_sales_and_clients")
    })
    const { result } = resData || {}
    console.log(result);

    return (
        isLoading ? <div className='lg:col-span-2'>
            <CustomLoader text="جارى تحميل المبيعات والعملاء الشهرية" />
        </div> : result.length === 0 && !isLoading && !isError ? <div className='lg:col-span-2' >
            <EmptyBox title="لا توجد مبيعات" icon={<LineChart />} />
        </div> : (!isError && result && result.length > 0) &&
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
    )
}

export default SalesAndClients