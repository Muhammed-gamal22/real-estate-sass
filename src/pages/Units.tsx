import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus, Search, Home, Loader2, AlertCircle, RefreshCw } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CustomTable from "@/customs/CustomTable";
import EmptyBox from "@/customs/EmptyBox";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteData, getData } from "@/services/services";
import { useModalStore } from "@/store/models/model-store";
import AddNewUnit from "@/modals/AddNewUnit";

const statusColor: Record<string, string> = {
  متاح: "bg-success/10 text-success border-success/20",
  محجوز: "bg-warning/10 text-warning border-warning/20",
  مباع: "bg-destructive/10 text-destructive border-destructive/20",
};

const unitStatus = {
  all: "الكل",
  available: "متاح",
  reserved: "محجوز",
  sold: "مباع",
};

const Units = () => {
  const [pageIndex, setPageIndex] = useState(0);
  const [search, setSearch] = useState("");
  const { openUnitModal } = useModalStore();
  const [status, setStatus] = useState<string>(unitStatus.all);
  const queryClient = useQueryClient();
  const [unitId, setUnitId] = useState<string>("");

  const { mutateAsync: deleteUnit } = useMutation({
    mutationFn: (id: string) => deleteData(`/units/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["units"] });
      queryClient.invalidateQueries({ queryKey: ["unit-statics"] });
    },
  });

  const { data: unitStaticsRes } = useQuery({
    queryKey: ["unit-statics"],
    queryFn: () => getData("/units/get-unit-statics"),
  });

  const unitsStatics = unitStaticsRes?.unitStatics || [];

  const {
    data: dataRes,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["units", pageIndex, status, search],
    queryFn: () =>
      getData("/units", {
        ...(status !== unitStatus.all && { unit_status: status }),
        search: search || undefined,
        page: pageIndex + 1,
        limit: 10,
      }),
  });

  const units = dataRes?.units || [];
  const totalPages = dataRes?.totalPages || 1;
  const totalUnitsCount = dataRes?.totalUnits ?? units.length;
  console.log(units);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPageIndex(0);
  };

  const handleStatusTabChange = (val: string) => {
    setStatus(val);
    setPageIndex(0);
  };

  const columns = [
    {
      accessorKey: "unit_number",
      header: "رقم الوحدة",
    },
    {
      accessorKey: "unit_name",
      header: "الاسم",
    },
    {
      accessorKey: "project_name",
      header: "المشروع",
    },
    {
      accessorKey: "unit_type",
      header: "النوع",
    },
    {
      accessorKey: "unit_space",
      header: "المساحة (م²)",
    },
    {
      accessorKey: "unit_price",
      header: "السعر (ر.س)",
    },
    {
      accessorKey: "unit_status",
      header: "الحالة",
      cell: ({ row }: any) => {
        const statusVal = row.original.unit_status;
        return (
          <span
            className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${statusColor[statusVal] || "bg-muted text-muted-foreground"
              }`}
          >
            {statusVal}
          </span>
        );
      },
    },
    {
      accessorKey: "unit_actions",
      header: "إجراء",
      cell: ({ row }: any) => {
        return (
          <div className="flex gap-2">
            <button
              onClick={() => {
                openUnitModal();
                setUnitId(row.original._id);
              }}
              className="cursor-pointer px-3 py-1 rounded-lg border text-blue-500 border-blue-500 text-xs hover:bg-blue-50 transition-colors"
            >
              تعديل
            </button>
            <button
              onClick={() => {
                if (confirm("هل أنت متأكد من حذف هذه الوحدة؟")) {
                  deleteUnit(row.original._id);
                }
              }}
              className="cursor-pointer px-3 py-1 rounded-lg border text-red-500 border-red-500 text-xs hover:bg-red-50 transition-colors"
            >
              حذف
            </button>
          </div>
        );
      },
    },
  ];

  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-heading font-bold text-foreground">
              إدارة الوحدات
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              {isLoading ? "جاري التحميل..." : `${totalUnitsCount} وحدة`}
            </p>
          </div>
          <Button
            onClick={() => {
              setUnitId("");
              openUnitModal();
            }}
            className="gap-2"
          >
            <Plus className="w-4 h-4" /> إضافة وحدة
          </Button>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          {unitsStatics?.map((s: any) => (
            <div
              key={s.title}
              className="glass-card rounded-xl p-4 text-center space-y-1"
            >
              <p className={`text-2xl font-heading font-bold ${s.color}`}>
                {s.count}
              </p>
              <p className="text-sm text-muted-foreground">{s.title}</p>
            </div>
          ))}
        </div>

        {/* Search Bar */}
        <div className="glass-card rounded-xl p-4 flex items-center gap-3">
          <div className="flex items-center gap-2 bg-background border border-border rounded-lg px-3 py-2 flex-1">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="بحث برقم الوحدة، الاسم، أو المشروع..."
              className="bg-transparent text-sm outline-none w-full placeholder:text-muted-foreground"
            />
          </div>
        </div>

        {/* Tabs Filter */}
        <Tabs defaultValue={unitStatus.all} dir="rtl">
          <TabsList>
            {Object.values(unitStatus).map((tabVal) => (
              <TabsTrigger
                key={tabVal}
                value={tabVal}
                onClick={() => handleStatusTabChange(tabVal)}
              >
                {tabVal}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {/* Error State */}
        {isError && (
          <div className="glass-card rounded-xl p-6 text-center space-y-3 border border-destructive/20 bg-destructive/5">
            <div className="flex justify-center text-destructive">
              <AlertCircle className="w-10 h-10" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">
              حدث خطأ أثناء تحميل الوحدات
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

        {/* Loading State */}
        {isLoading && !isError && (
          <div className="glass-card rounded-xl p-12 flex flex-col items-center justify-center gap-3 text-muted-foreground">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
            <p className="text-sm">جاري تحميل الوحدات العقارية...</p>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !isError && units.length === 0 && (
          <div className="py-4">
            <EmptyBox
              title="لا توجد وحدات عقارية متطابقة حالياً"
              icon={<Home className="w-12 h-12 text-muted-foreground" />}
            />
          </div>
        )}

        {/* Table Data */}
        {!isLoading && !isError && units.length > 0 && (
          <div className="glass-card rounded-xl overflow-hidden p-2">
            <CustomTable
              columns={columns}
              data={units}
              onPageChange={(page) => setPageIndex(page)}
              pageSize={10}
              totalPages={totalPages}
              pageIndex={pageIndex}
            />
          </div>
        )}
      </div>

      <AddNewUnit setUnitId={setUnitId} unitId={unitId} />
    </>
  );
};

export default Units;
