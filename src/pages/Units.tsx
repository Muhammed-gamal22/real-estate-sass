import DashboardSidebar from "@/components/DashboardSidebar";
import DashboardHeader from "@/components/DashboardHeader";
import { Button } from "@/components/ui/button";
import { Plus, Search, Filter, Home, Bed, Bath, Maximize } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CustomTable from "@/customs/CustomTable";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteData, getData } from "@/services/services";
import { useState } from "react";
import { useModalStore } from "@/store/models/model-store";
import AddNewUnit from "@/modals/AddNewUnit";
import CustomButton from "@/customs/Button";

const units = [
  { id: "U-001", name: "وحدة A-101", project: "واحة النرجس", floor: 1, type: "شقة", beds: 3, baths: 2, area: 165, price: "750,000", status: "متاح" },
  { id: "U-002", name: "وحدة A-102", project: "واحة النرجس", floor: 1, type: "شقة", beds: 2, baths: 1, area: 120, price: "520,000", status: "محجوز" },
  { id: "U-003", name: "وحدة B-201", project: "أبراج الروضة", floor: 2, type: "شقة", beds: 4, baths: 3, area: 220, price: "980,000", status: "مباع" },
  { id: "U-004", name: "فيلا V-01", project: "فلل الياسمين", floor: 0, type: "فيلا", beds: 5, baths: 4, area: 400, price: "2,500,000", status: "متاح" },
  { id: "U-005", name: "وحدة C-301", project: "أبراج الروضة", floor: 3, type: "شقة", beds: 3, baths: 2, area: 185, price: "850,000", status: "متاح" },
  { id: "U-006", name: "مكتب M-101", project: "مجمع الشاطئ", floor: 1, type: "مكتب", beds: 0, baths: 1, area: 80, price: "450,000", status: "محجوز" },
  { id: "U-007", name: "وحدة A-201", project: "واحة النرجس", floor: 2, type: "شقة", beds: 3, baths: 2, area: 170, price: "780,000", status: "متاح" },
  { id: "U-008", name: "فيلا V-02", project: "فلل الياسمين", floor: 0, type: "فيلا", beds: 6, baths: 5, area: 500, price: "3,200,000", status: "مباع" },
];

const statusColor: Record<string, string> = {
  "متاح": "bg-success/10 text-success border-success/20",
  "محجوز": "bg-warning/10 text-warning border-warning/20",
  "مباع": "bg-destructive/10 text-destructive border-destructive/20",
};

const unitStatus = {
  all: "الكل",
  available: "متاح",
  reserved: "محجوز",
  sold: "مباع",
}

const Units = () => {
  const [pageIndex, setPageIndex] = useState(0)
  const { openUnitModal } = useModalStore()
  const [status, setStatus] = useState<string>(unitStatus.all)
  const queryClient = useQueryClient();
  const [unitId, setUnitId] = useState<string>("")
  const { mutateAsync: deleteUnit } = useMutation({
    mutationFn: (id: string) => deleteData(`/units/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["units", pageIndex, status] })
    }
  })
  const { data: unitStaticsRes } = useQuery({
    queryKey: ["unit-statics"],
    queryFn: () => getData("/units/get-unit-statics")
  })


  const { data: projectStaticsRes } = useQuery({
    queryKey: ["project-statics"],
    queryFn: () => getData("/projects/get-project-statics")
  })

  console.log(projectStaticsRes)


  const unitsStatics = unitStaticsRes?.unitStatics || []
  const { data: dataRes = { units: [], totalPages: 0 }, isLoading } = useQuery({
    queryKey: ["units", pageIndex, status],
    queryFn: () => getData("/units", {
      ...(status !== unitStatus.all && { unit_status: status }),
      page: pageIndex + 1,
      limit: 10,
    })
  })
  const { units, totalPages } = dataRes;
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
      header: "المساحة",
    },
    {
      accessorKey: "unit_price",
      header: "السعر",
    },
    {
      accessorKey: "unit_status",
      header: "الحالة",
      cell: ({ row }) => {
        const status = row.original.unit_status;
        return (
          <span className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${statusColor[status]}`}>
            {status}
          </span>
        );
      },
    },
    {
      accessorKey: "unit_actions",
      header: "أجراء",
      cell: ({ row }) => {
        const status = row.original.unit_status;
        return (
          <div className="flex gap-2">
            <button onClick={() => {
              deleteUnit(row.original._id)
            }} className="cursor-pointer w-[50px] rounded-lg border text-red-500 border-red-500 h-[30px] text-[10px]">حذف</button>
            <button onClick={() => {
              openUnitModal()
              setUnitId(row.original._id)
              // editUnit(row.original._id)
            }} className="cursor-pointer w-[50px] rounded-lg border text-blue-500 border-blue-500 h-[30px] text-[10px]">تعديل</button>
          </div>
        );
      },
    },
  ]


  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-heading font-bold text-foreground">إدارة الوحدات</h2>
            <p className="text-sm text-muted-foreground mt-1">{units.length} وحدة</p>
          </div>
          <Button onClick={() => {
            setUnitId("")
            openUnitModal()
          }} className="gap-2"><Plus className="w-4 h-4" />إضافة وحدة</Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          {unitsStatics?.map((s: any) => (
            <div key={s.title} className="glass-card rounded-xl p-4 text-center">
              <p className={`text-2xl font-heading font-bold ${s.color}`}>{s.count}</p>
              <p className="text-sm text-muted-foreground">{s.title}</p>
            </div>
          ))}
        </div>

        <Tabs defaultValue={unitStatus.all} dir="rtl">
          <TabsList>
            {Object.values(unitStatus).map(unitStatus => (
              <TabsTrigger
                key={unitStatus}
                value={unitStatus}
                onClick={() => setStatus(unitStatus)}
              >{unitStatus}</TabsTrigger>
            ))}
          </TabsList>
          {Object.values(unitStatus).map(tab => (
            <TabsContent key={tab} value={tab}>
              <CustomTable
                columns={columns}
                data={units}
                onPageChange={(page) => {
                  setPageIndex(page)
                }}
                pageSize={10}
                totalPages={totalPages}
                pageIndex={pageIndex}
              />

            </TabsContent>
          ))}
        </Tabs>

      </div>
      <AddNewUnit setUnitId={setUnitId} unitId={unitId} />
    </>
  );
};

export default Units;
