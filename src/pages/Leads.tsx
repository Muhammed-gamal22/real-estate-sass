import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Plus,
  Search,
  Phone,
  Mail,
  Trash2,
  Edit,
  Users,
  AlertCircle,
  Loader2,
  RefreshCw,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import CustomButton from "@/customs/Button";
import EmptyBox from "@/customs/EmptyBox";
import { useModalStore } from "@/store/models/model-store";
import AddNewClient from "@/modals/AddNewClient";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getData, deleteData } from "@/services/services";
import { ClientType } from "@/types";
import CustomTable from "@/customs/CustomTable";

const stageColors: Record<string, string> = {
  جديد: "bg-info/10 text-info border-info/20",
  متابعة: "bg-warning/10 text-warning border-warning/20",
  تفاوض: "bg-accent/10 text-accent border-accent/20",
  مغلق: "bg-success/10 text-success border-success/20",
  ملغي: "bg-destructive/10 text-destructive border-destructive/20",
};

const STAGES = ["جديد", "متابعة", "تفاوض", "مغلق", "ملغي"];

const Leads = () => {
  const { openNewClient } = useModalStore();
  const queryClient = useQueryClient();
  const [selectedClientId, setSelectedClientId] = useState<string | undefined>();
  const [search, setSearch] = useState("");
  const [selectedStageFilter, setSelectedStageFilter] = useState<string>("الكل");
  const [pageIndex, setPageIndex] = useState(0);
  const pageSize = 6;

  const {
    data: apiData,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["clients", search, selectedStageFilter, pageIndex, pageSize],
    queryFn: () =>
      getData("clients", {
        page: pageIndex + 1,
        limit: pageSize,
        search: search || undefined,
        stage: selectedStageFilter !== "الكل" ? selectedStageFilter : undefined,
      }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteData(`clients/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["clients"] });
    },
  });

  const handleOpenAdd = () => {
    setSelectedClientId(undefined);
    openNewClient();
  };

  const handleEdit = (id?: string) => {
    setSelectedClientId(id);
    openNewClient();
  };

  const handleDelete = (id?: string) => {
    if (id && confirm("هل أنت متأكد من حذف هذا العميل؟")) {
      deleteMutation.mutate(id);
    }
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPageIndex(0);
  };

  const handleStageFilterChange = (stage: string) => {
    setSelectedStageFilter(stage);
    setPageIndex(0);
  };

  const clientsList: ClientType[] = apiData?.clients || [];
  const totalPages: number = apiData?.pages || 1;
  const filteredCount: number = apiData?.filteredCount ?? clientsList.length;
  const totalCount: number = apiData?.totalClients ?? filteredCount;

  const stats: Record<string, number> = apiData?.stats || {
    جديد: 0,
    متابعة: 0,
    تفاوض: 0,
    مغلق: 0,
    ملغي: 0,
  };



  const columns = [
    {
      accessorKey: "client_name",
      header: "العميل",
      cell: ({ row }: any) => {
        const lead = row.original;

        return (
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-heading font-bold text-sm">
              {lead.client_name ? lead.client_name.charAt(0) : "ع"}
            </div>

            <div>
              <p className="font-medium text-foreground">
                {lead.client_name}
              </p>

              {lead.notes && (
                <p className="text-xs text-muted-foreground">
                  {lead.notes}
                </p>
              )}
            </div>
          </div>
        );
      },
    },

    {
      accessorKey: "contact",
      header: "التواصل",
      cell: ({ row }: any) => {
        const lead = row.original;

        return (
          <div className="flex items-center gap-2">
            {lead.client_phone && (
              <a
                href={`tel:${lead.client_phone}`}
                title={lead.client_phone}
                className="w-7 h-7 rounded-lg bg-success/10 flex items-center justify-center text-success hover:bg-success/20"
              >
                <Phone className="w-3.5 h-3.5" />
              </a>
            )}

            {lead.client_email && (
              <a
                href={`mailto:${lead.client_email}`}
                title={lead.client_email}
                className="w-7 h-7 rounded-lg bg-info/10 flex items-center justify-center text-info hover:bg-info/20"
              >
                <Mail className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        );
      },
    },

    {
      accessorKey: "property_interest",
      header: "العقار المهتم به",
      cell: ({ row }: any) =>
        row.original.property_interest || "-",
    },

    {
      accessorKey: "source",
      header: "المصدر",
      cell: ({ row }: any) =>
        row.original.source || "موقع إلكتروني",
    },

    {
      accessorKey: "stage",
      header: "المرحلة",
      cell: ({ row }: any) => {
        const stage = row.original.stage || "جديد";

        return (
          <span
            className={`px-2.5 py-1 rounded-full text-xs font-medium border ${stageColors[stage] ||
              "bg-primary/10 text-primary border-primary/20"
              }`}
          >
            {stage}
          </span>
        );
      },
    },

    {
      accessorKey: "createdAt",
      header: "التاريخ",
      cell: ({ row }: any) =>
        row.original.createdAt
          ? new Date(row.original.createdAt).toLocaleDateString("ar-EG")
          : "-",
    },

    {
      accessorKey: "actions",
      header: "إجراء",
      cell: ({ row }: any) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleEdit(row.original._id)}
            className="text-muted-foreground hover:text-primary p-1"
            title="تعديل"
          >
            <Edit className="w-4 h-4" />
          </button>

          <button
            onClick={() => handleDelete(row.original._id)}
            disabled={deleteMutation.isPending}
            className="text-muted-foreground hover:text-destructive p-1 disabled:opacity-40"
            title="حذف"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-heading font-bold text-foreground">
            العملاء المحتملين
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            {isLoading ? "جاري الحساب..." : `إجمالي العملاء: ${totalCount}`}
          </p>
        </div>
        <CustomButton
          onClick={handleOpenAdd}
          className="bg-primary text-white px-4 py-2 rounded-lg flex items-center gap-2"
          type="button"
        >
          <Plus className="w-4 h-4" /> إضافة عميل
        </CustomButton>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        {STAGES.map((stage) => {
          const count = stats[stage] ?? 0;
          const isSelected = selectedStageFilter === stage;

          return (
            <div
              key={stage}
              onClick={() =>
                handleStageFilterChange(isSelected ? "الكل" : stage)
              }
              className={`glass-card rounded-xl p-4 text-center cursor-pointer transition-all ${isSelected
                ? "ring-2 ring-primary bg-primary/5 border-primary"
                : "hover:border-primary/40"
                }`}
            >
              <p className="text-2xl font-heading font-bold text-foreground">
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin mx-auto text-muted-foreground" />
                ) : (
                  count
                )}
              </p>
              <span
                className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium border mt-1 ${stageColors[stage]}`}
              >
                {stage}
              </span>
            </div>
          );
        })}
      </div>

      <div className="glass-card rounded-xl p-4 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 bg-background border border-border rounded-lg px-3 py-2 flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="بحث بالاسم أو الهاتف أو العقار المهتم به..."
            className="bg-transparent text-sm outline-none w-full placeholder:text-muted-foreground"
          />
        </div>

        {selectedStageFilter !== "الكل" && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleStageFilterChange("الكل")}
            className="text-xs text-muted-foreground"
          >
            عرض الكل
          </Button>
        )}
      </div>


      {isError && (
        <div className="glass-card rounded-xl p-6 text-center space-y-3 border border-destructive/20 bg-destructive/5">
          <div className="flex justify-center text-destructive">
            <AlertCircle className="w-10 h-10" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">
            حدث خطأ أثناء تحميل بيانات العملاء
          </h3>
          <p className="text-sm text-muted-foreground">
            {(error as any)?.message || "يرجى التحقق من اتصالك بالسيرفر والمحاولة مجدداً."}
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


      {isLoading && !isError && (
        <div className="glass-card rounded-xl p-8 flex flex-col items-center justify-center gap-3 text-muted-foreground">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
          <p className="text-sm">جاري تحميل بيانات العملاء...</p>
        </div>
      )}
      {!isLoading && !isError && clientsList.length === 0 && (
        <div className="py-4">
          <EmptyBox
            title="لا يوجد عملاء مطبقين لبحثك أو لا توجد بيانات حالياً"
            icon={<Users className="w-12 h-12 text-muted-foreground" />}
          />
        </div>
      )}

      {!isLoading && !isError && clientsList.length > 0 && (
        <div className="glass-card rounded-xl overflow-hidden p-2">
          <CustomTable
            columns={columns}
            data={clientsList}
            onPageChange={(page) => setPageIndex(page)}
            pageSize={10}
            totalPages={totalPages}
            pageIndex={pageIndex}
          />
        </div>
        // <div className="glass-card rounded-xl overflow-hidden space-y-4">
        //   <div className="overflow-x-auto">
        //     <table className="w-full text-sm">
        //       <thead>
        //         <tr className="border-b border-border bg-muted/30">
        //           <th className="text-right py-3 px-4 text-muted-foreground font-medium">
        //             العميل
        //           </th>
        //           <th className="text-right py-3 px-4 text-muted-foreground font-medium">
        //             التواصل
        //           </th>
        //           <th className="text-right py-3 px-4 text-muted-foreground font-medium">
        //             العقار المهتم به
        //           </th>
        //           <th className="text-right py-3 px-4 text-muted-foreground font-medium">
        //             المصدر
        //           </th>
        //           <th className="text-right py-3 px-4 text-muted-foreground font-medium">
        //             المرحلة
        //           </th>
        //           <th className="text-right py-3 px-4 text-muted-foreground font-medium">
        //             التاريخ
        //           </th>
        //           <th className="text-right py-3 px-4 text-muted-foreground font-medium">
        //             إجراء
        //           </th>
        //         </tr>
        //       </thead>
        //       <tbody>
        //         {clientsList.map((lead) => (
        //           <tr
        //             key={lead._id}
        //             className="border-b border-border/50 hover:bg-muted/50 transition-colors"
        //           >
        //             <td className="py-3 px-4">
        //               <div className="flex items-center gap-3">
        //                 <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-heading font-bold text-sm">
        //                   {lead.client_name ? lead.client_name.charAt(0) : "ع"}
        //                 </div>
        //                 <div>
        //                   <p className="font-medium text-foreground">
        //                     {lead.client_name}
        //                   </p>
        //                   {lead.notes && (
        //                     <p className="text-xs text-muted-foreground">
        //                       {lead.notes}
        //                     </p>
        //                   )}
        //                 </div>
        //               </div>
        //             </td>
        //             <td className="py-3 px-4">
        //               <div className="flex items-center gap-2">
        //                 {lead.client_phone && (
        //                   <a
        //                     href={`tel:${lead.client_phone}`}
        //                     title={lead.client_phone}
        //                     className="w-7 h-7 rounded-lg bg-success/10 flex items-center justify-center text-success hover:bg-success/20"
        //                   >
        //                     <Phone className="w-3.5 h-3.5" />
        //                   </a>
        //                 )}
        //                 {lead.client_email && (
        //                   <a
        //                     href={`mailto:${lead.client_email}`}
        //                     title={lead.client_email}
        //                     className="w-7 h-7 rounded-lg bg-info/10 flex items-center justify-center text-info hover:bg-info/20"
        //                   >
        //                     <Mail className="w-3.5 h-3.5" />
        //                   </a>
        //                 )}
        //               </div>
        //             </td>
        //             <td className="py-3 px-4 text-muted-foreground">
        //               {lead.property_interest || "-"}
        //             </td>
        //             <td className="py-3 px-4 text-muted-foreground">
        //               {lead.source || "موقع إلكتروني"}
        //             </td>
        //             <td className="py-3 px-4">
        //               <span
        //                 className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${stageColors[lead.stage || "جديد"] ||
        //                   "bg-primary/10 text-primary border-primary/20"
        //                   }`}
        //               >
        //                 {lead.stage || "جديد"}
        //               </span>
        //             </td>
        //             <td className="py-3 px-4 text-muted-foreground text-xs">
        //               {lead.createdAt
        //                 ? new Date(lead.createdAt).toLocaleDateString("ar-EG")
        //                 : "-"}
        //             </td>
        //             <td className="py-3 px-4">
        //               <div className="flex items-center gap-2">
        //                 <button
        //                   onClick={() => handleEdit(lead._id)}
        //                   className="text-muted-foreground hover:text-primary p-1"
        //                   title="تعديل"
        //                 >
        //                   <Edit className="w-4 h-4" />
        //                 </button>
        //                 <button
        //                   onClick={() => handleDelete(lead._id)}
        //                   className="text-muted-foreground hover:text-destructive p-1 disabled:opacity-40"
        //                   disabled={deleteMutation.isPending}
        //                   title="حذف"
        //                 >
        //                   <Trash2 className="w-4 h-4" />
        //                 </button>
        //               </div>
        //             </td>
        //           </tr>
        //         ))}
        //       </tbody>
        //     </table>
        //   </div>

        //   {/* Pagination Component Bar */}
        //   <div className="flex flex-wrap items-center justify-between gap-4 p-4 border-t border-border bg-muted/20">
        //     <div className="text-xs text-muted-foreground">
        //       عرض {clientsList.length} من أصل {filteredCount} عميل
        //     </div>

        //     <div className="flex items-center gap-2">
        //       <Button
        //         variant="outline"
        //         size="sm"
        //         disabled={pageIndex === 0}
        //         onClick={() => setPageIndex((prev) => Math.max(prev - 1, 0))}
        //         className="gap-1 text-xs"
        //       >
        //         <ChevronRight className="w-4 h-4" /> السابق
        //       </Button>

        //       <span className="text-xs px-3 py-1 font-medium bg-background border border-border rounded-md">
        //         صفحة {pageIndex + 1} من {totalPages}
        //       </span>

        //       <Button
        //         variant="outline"
        //         size="sm"
        //         disabled={pageIndex + 1 >= totalPages}
        //         onClick={() => setPageIndex((prev) => prev + 1)}
        //         className="gap-1 text-xs"
        //       >
        //         التالي <ChevronLeft className="w-4 h-4" />
        //       </Button>
        //     </div>
        //   </div>
        // </div>
      )
      }

      {/* Add / Edit Client Modal */}
      <AddNewClient clientId={selectedClientId} />
    </div >
  );
};

export default Leads;
