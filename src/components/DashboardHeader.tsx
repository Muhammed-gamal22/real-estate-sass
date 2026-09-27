import { Bell, Search, ChevronDown, LogOut, Edit, ViewIcon, Eye } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getData } from "@/services/services";
import CustomDropdown from "@/customs/CustomDropdown";
import { useTokenStore } from "@/store/services/token-store";
import { useNavigate, useParams } from "react-router-dom";

const DashboardHeader = () => {
  const { data: resData, isLoading } = useQuery({
    queryKey: ["profile/admin"],
    queryFn: () => getData("profile/admin"),
    staleTime: Infinity,
    gcTime: Infinity
  })
  const { profile } = resData || {};
  const { removeToken } = useTokenStore()
  const navigate = useNavigate();
  const { id } = useParams()
  const redirect_url = import.meta.env.VITE_REDIRECT_TO
  return (
    <header className="flex items-center justify-between mb-8">
      <div>
        <h1 className="text-2xl font-heading font-bold text-foreground">مرحباً،{profile?.user_name} 👋</h1>
        <p className="text-muted-foreground text-sm mt-1">إليك ملخص أداء منصتك اليوم</p>
      </div>
      <div className="flex items-center gap-3">
        {/* <div className="hidden md:flex items-center gap-2 bg-card border border-border rounded-xl px-4 py-2.5">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="بحث..."
            className="bg-transparent text-sm outline-none w-40 placeholder:text-muted-foreground"
          />
        </div>
        <button className="relative w-10 h-10 rounded-xl bg-card border border-border flex items-center justify-center hover:bg-muted transition-colors">
          <Bell className="w-5 h-5 text-muted-foreground" />
          <span className="absolute -top-1 -left-1 w-5 h-5 rounded-full bg-destructive text-destructive-foreground text-[10px] font-bold flex items-center justify-center">
            3
          </span>
        </button> */}
        <CustomDropdown content={
          <div className="flex flex-col text-right gap-4">
            <div className="space-y-1 text-xs"  >
              <button onClick={() => {
                navigate(`/companies/${id}/settings`)
              }} className="w-full items-center  flex text-xs gap-3 px-1 py-2 rounded-lg hover:text-white hover:bg-primary cursor-pointer  ">
                <span>تعديل الملف الشخصي</span>
                <Edit className="w-4 h-4 shrink-0" />
              </button>
              <button onClick={() => {
                window.open(`${redirect_url}/${id}`, "_blank")
              }} className="w-full items-center  flex text-xs gap-3 px-1 py-2 rounded-lg hover:text-white hover:bg-primary cursor-pointer  ">
                <span>الدخول لموقع الشركة العام</span>
                <Eye className="w-4 h-4 shrink-0" />
              </button>
              <button onClick={() => {
                sessionStorage.removeItem("token")
                removeToken()
                navigate(`/login/${id}`)
              }} className="w-full items-center  flex text-xs gap-3 px-1 py-2 rounded-lg hover:text-white hover:bg-primary cursor-pointer  ">
                <span>تسجيل الخروج من الحساب</span>
                <LogOut className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        } render={<div className="flex items-center gap-2 bg-card border border-border rounded-xl px-3 py-2 cursor-pointer hover:bg-muted transition-colors">
          <div className="w-8 h-8 rounded-lg stat-gradient-blue flex items-center justify-center text-primary-foreground font-heading font-bold text-sm">
            {profile?.user_name?.trim().split(' ')[0][0]}
          </div>
          <div className="hidden sm:block text-right">
            <p className="text-sm font-medium text-foreground leading-tight">{profile?.user_name}</p>
            <p className="text-[11px] text-muted-foreground">{profile?.user_role}</p>
          </div>
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        </div>}>

        </CustomDropdown>

      </div>
    </header>
  );
};

export default DashboardHeader;
