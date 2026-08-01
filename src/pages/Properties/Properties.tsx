import DashboardSidebar from "@/components/DashboardSidebar";
import DashboardHeader from "@/components/DashboardHeader";
import { Button } from "@/components/ui/button";
import { Search, Plus, Filter, Grid3X3, List, House, Loader, Scroll, Loader2, Loader2Icon } from "lucide-react";
import { useState } from "react";
// import { openModal } from "@/store/models/model-store";
import AddPropertyModal from "@/modals/AddPropertyModal";
import Property from "@/components/Property";
import { PropertyType } from "@/types";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { getData } from "@/services/services";
import { useNavigate } from "react-router-dom";
import { useModalStore } from "@/store/models/model-store";
import EmptyBox from "@/customs/EmptyBox";
import CustomButton from "@/customs/Button";
const statusColor: Record<string, string> = {
  "متاح": "bg-success/10 text-success border-success/20",
  "محجوز": "bg-warning/10 text-warning border-warning/20",
  "مباع": "bg-destructive/10 text-destructive border-destructive/20",
};

const Properties = () => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const { openPropertyModal } = useModalStore()
  const [searchValue, setSearchValue] = useState("")
  const [pageIndex, setPageIndex] = useState(0);
  const pageSize = 6;
  const { data: propResponse, isPending, isError } = useQuery({
    queryKey: ["properties", searchValue, pageIndex, pageSize],
    queryFn: () => getData("/properties", {
      ...(searchValue && { property_name: searchValue }),
      page: pageIndex + 1,
      limit: pageSize,
      // page: pageParam
    })
  })
  const properties = propResponse?.properties || [];
  const totalPages = propResponse?.pages || 0
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-heading font-bold text-foreground">إدارة العقارات</h2>
          {/* <p className="text-sm text-muted-foreground mt-1">إجمالي {allProperties} عقار</p> */}
        </div>
        <Button onClick={() => {
          openPropertyModal()
        }} className="gap-2">
          <Plus className="w-4 h-4" />
          إضافة عقار
        </Button>
      </div>
      <div className="glass-card rounded-xl p-4 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 bg-background border border-border rounded-lg px-3 py-2 flex-1 min-w-[200px]">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input onChange={(e) => setSearchValue(e.target.value)} type="text" placeholder="بحث عن عقار..." className="bg-transparent text-sm outline-none w-full placeholder:text-muted-foreground" />
        </div>
      </div>
      {properties.length > 0 ?
        <div>
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {properties?.map((prop) => (
              <Property key={prop?._id} {...prop} />
            ))}
          </div>
          <div className="flex p-2 gap-3 items-center">
            <CustomButton
              className="!bg-muted text-black disabled:!cursor-not-allowed"
              disabled={pageIndex === 0}
              onClick={() =>
                setPageIndex(pageIndex - 1)
              } >
              Prev
            </CustomButton>
            <span>
              Page {pageIndex + 1} / {totalPages}
            </span>

            <CustomButton
              disabled={pageIndex + 1 >= totalPages}
              onClick={() =>
                setPageIndex(pageIndex + 1)
              }
            >
              Next
            </CustomButton>
          </div>
        </div>
        : properties.length === 0 && !isPending ? <EmptyBox
          icon={<House className="w-10 h-10 text-muted-foreground/50" />}
          title="لا توجد عقارات" /> : isPending ? <div className="flex items-center justify-center h-full">
            <Loader2 className="animate-spin" />
          </div> : null}
      {isPending && !isError && (
        <div className="glass-card rounded-xl p-12 flex flex-col items-center justify-center gap-3 text-muted-foreground">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
          <p className="text-sm">جاري تحميل العقارات...</p>
        </div>
      )}
      <AddPropertyModal />
    </div>
  );
};

export default Properties;
