import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Plus,
  Search,
  Shield,
  ShieldCheck,
  User,
  Trash2,
  Edit,
  Users as UsersIcon,
  Loader2,
  AlertCircle,
  RefreshCw,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import CustomButton from "@/customs/Button";
import EmptyBox from "@/customs/EmptyBox";
import AddNewUser from "@/modals/AddNewUser";
import { useModalStore } from "@/store/models/model-store";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getData, deleteData } from "@/services/services";
import { UserType } from "@/types";

const fallbackUsers: UserType[] = [
  { _id: "1", user_name: "أحمد محمد", user_email: "ahmed@aqari.sa", user_role: "مدير النظام", user_status: "نشط", last_login: "منذ ساعة" },
  { _id: "2", user_name: "سارة العتيبي", user_email: "sara@aqari.sa", user_role: "مدير مبيعات", user_status: "نشط", last_login: "منذ 3 ساعات" },
  { _id: "3", user_name: "خالد الغامدي", user_email: "khaled@aqari.sa", user_role: "وكيل مبيعات", user_status: "نشط", last_login: "أمس" },
  { _id: "4", user_name: "نورة السلمان", user_email: "noura@aqari.sa", user_role: "وكيل مبيعات", user_status: "نشط", last_login: "منذ يومين" },
  { _id: "5", user_name: "فهد الحربي", user_email: "fahad@aqari.sa", user_role: "محاسب", user_status: "غير نشط", last_login: "منذ أسبوع" },
  { _id: "6", user_name: "مريم الدوسري", user_email: "mariam@aqari.sa", user_role: "وكيل مبيعات", user_status: "نشط", last_login: "اليوم" },
];

const roleColors: Record<string, string> = {
  "مدير النظام": "stat-gradient-purple",
  "مدير مبيعات": "stat-gradient-blue",
  "وكيل مبيعات": "stat-gradient-green",
  محاسب: "stat-gradient-amber",
};

const roleIcon: Record<string, typeof Shield> = {
  "مدير النظام": ShieldCheck,
  "مدير مبيعات": Shield,
  "وكيل مبيعات": User,
  محاسب: User,
};

const UsersPage = () => {
  const { openUserModal } = useModalStore();
  const queryClient = useQueryClient();
  const [selectedUserId, setSelectedUserId] = useState<string | undefined>();
  const [search, setSearch] = useState("");
  const [pageIndex, setPageIndex] = useState(0);
  const pageSize = 6;

  const {
    data: apiData,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["users", search, pageIndex, pageSize],
    queryFn: () =>
      getData("users", {
        page: pageIndex + 1,
        limit: pageSize,
        search: search || undefined,
      }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteData(`users/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  const handleOpenAdd = () => {
    setSelectedUserId(undefined);
    openUserModal();
  };

  const handleEdit = (id?: string) => {
    setSelectedUserId(id);
    openUserModal();
  };

  const handleDelete = (id?: string) => {
    if (id && confirm("هل أنت متأكد من حذف هذا المستخدم؟")) {
      deleteMutation.mutate(id);
    }
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPageIndex(0);
  };

  const fetchedUsers: UserType[] = apiData?.users || [];
  const userList = fetchedUsers.length > 0 ? fetchedUsers : fallbackUsers;
  const totalPages = apiData?.pages || 1;
  const totalCount = apiData?.totalUsers ?? userList.length;

  const filteredUsers = userList.filter((user) => {
    if (!search) return true;
    const query = search.toLowerCase();
    return (
      user.user_name?.toLowerCase().includes(query) ||
      user.user_email?.toLowerCase().includes(query) ||
      user.user_role?.toLowerCase().includes(query)
    );
  });

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-heading font-bold text-foreground">
            إدارة المستخدمين
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            {isLoading ? "جاري التحميل..." : `${totalCount} مستخدم`}
          </p>
        </div>
        <CustomButton
          onClick={handleOpenAdd}
          className="bg-primary text-white px-4 py-2 rounded-lg flex items-center gap-2"
          type="button"
        >
          <Plus className="w-4 h-4" /> إضافة مستخدم
        </CustomButton>
      </div>

      {/* Search Input Bar */}
      <div className="glass-card rounded-xl p-4 flex items-center gap-3">
        <div className="flex items-center gap-2 bg-background border border-border rounded-lg px-3 py-2 flex-1">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="بحث عن مستخدم..."
            className="bg-transparent text-sm outline-none w-full placeholder:text-muted-foreground"
          />
        </div>
      </div>

      {/* Error State */}
      {isError && (
        <div className="glass-card rounded-xl p-6 text-center space-y-3 border border-destructive/20 bg-destructive/5">
          <div className="flex justify-center text-destructive">
            <AlertCircle className="w-10 h-10" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">
            حدث خطأ أثناء تحميل بيانات المستخدمين
          </h3>
          <p className="text-sm text-muted-foreground">
            {(error as any)?.message || "يرجى التثبت من الاتصال والمحاولة مجدداً."}
          </p>
          <Button
            variant="outline"
            onClick={() => refetch()}
            className="gap-2 mx-auto mt-2"
          >
            <RefreshCw className="w-4 h-4" /> إعادة المحاولة
          </Button>
        </div>
      )}

      {/* Loading State */}
      {isLoading && !isError && (
        <div className="glass-card rounded-xl p-12 flex flex-col items-center justify-center gap-3 text-muted-foreground">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
          <p className="text-sm">جاري تحميل مستخدمي النظام...</p>
        </div>
      )}

      {/* Empty State */}
      {!isLoading && !isError && filteredUsers.length === 0 && (
        <div className="py-4">
          <EmptyBox
            title="لا يوجد مستخدمين متاحين حالياً"
            icon={<UsersIcon className="w-12 h-12 text-muted-foreground" />}
          />
        </div>
      )}

      {/* Users Cards Grid */}
      {!isLoading && !isError && filteredUsers.length > 0 && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredUsers.map((user) => {
              const RoleIcon = roleIcon[user.user_role] || User;
              const initialAvatar = user.user_name ? user.user_name.charAt(0) : "م";

              return (
                <div
                  key={user._id}
                  className="glass-card rounded-xl p-5 hover:shadow-md transition-shadow flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-12 h-12 rounded-xl ${
                            roleColors[user.user_role] || "stat-gradient-blue"
                          } flex items-center justify-center text-primary-foreground font-heading font-bold text-lg`}
                        >
                          {initialAvatar}
                        </div>
                        <div>
                          <h3 className="font-heading font-semibold text-foreground">
                            {user.user_name}
                          </h3>
                          <p className="text-xs text-muted-foreground">
                            {user.user_email}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleEdit(user._id)}
                          className="text-muted-foreground hover:text-primary p-1 rounded-md"
                          title="تعديل"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(user._id)}
                          className="text-muted-foreground hover:text-destructive p-1 rounded-md disabled:opacity-40"
                          disabled={deleteMutation.isPending}
                          title="حذف"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mb-4">
                      <RoleIcon className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">
                        {user.user_role}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-border">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                        user.user_status === "نشط"
                          ? "bg-success/10 text-success border-success/20"
                          : "bg-muted text-muted-foreground border-border"
                      }`}
                    >
                      {user.user_status || "نشط"}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      آخر دخول: {user.last_login || "اليوم"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pagination Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 glass-card rounded-xl">
            <div className="text-xs text-muted-foreground">
              عرض {filteredUsers.length} من أصل {totalCount} مستخدم
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={pageIndex === 0}
                onClick={() => setPageIndex((prev) => Math.max(prev - 1, 0))}
                className="gap-1 text-xs"
              >
                <ChevronRight className="w-4 h-4" /> السابق
              </Button>

              <span className="text-xs px-3 py-1 font-medium bg-background border border-border rounded-md">
                صفحة {pageIndex + 1} من {totalPages}
              </span>

              <Button
                variant="outline"
                size="sm"
                disabled={pageIndex + 1 >= totalPages}
                onClick={() => setPageIndex((prev) => prev + 1)}
                className="gap-1 text-xs"
              >
                التالي <ChevronLeft className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </>
      )}

      {/* Add / Edit User Modal */}
      <AddNewUser userId={selectedUserId} />
    </div>
  );
};

export default UsersPage;
