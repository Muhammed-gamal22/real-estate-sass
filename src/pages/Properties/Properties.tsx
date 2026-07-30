import DashboardSidebar from "@/components/DashboardSidebar";
import DashboardHeader from "@/components/DashboardHeader";
import { Button } from "@/components/ui/button";
import { Search, Plus, Filter, Grid3X3, List, House, Loader, Scroll, Loader2, Loader2Icon } from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
// import { openModal } from "@/store/models/model-store";
import AddPropertyModal from "@/modals/AddPropertyModal";
import Property from "@/components/Property";
import { PropertyType } from "@/types";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { getData } from "@/services/services";
import { useNavigate } from "react-router-dom";
import { useModalStore } from "@/store/models/model-store";
import EmptyBox from "@/customs/EmptyBox";
const statusColor: Record<string, string> = {
  "متاح": "bg-success/10 text-success border-success/20",
  "محجوز": "bg-warning/10 text-warning border-warning/20",
  "مباع": "bg-destructive/10 text-destructive border-destructive/20",
};

const Properties = () => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const { openPropertyModal } = useModalStore()
  const [searchValue, setSearchValue] = useState("")
  const { data: propResponse, fetchNextPage, hasNextPage, isFetchingNextPage, isPending } = useInfiniteQuery<{
    properties: PropertyType[],
    page: number,
    allCompanyProperties: number,
    pages: number
  }, Error>({
    queryKey: ["properties", searchValue],
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      if (lastPage?.page && lastPage?.pages && lastPage?.page < lastPage?.pages) {
        return lastPage.page + 1
      }
      return undefined
    },
    queryFn: ({ pageParam }) => getData("/properties", {
      ...(searchValue && { property_name: searchValue }),
      page: pageParam
    })
  })
  const properties = propResponse?.pages?.flatMap(page => page?.properties) || [];
  const allProperties = propResponse?.pages?.[0]?.allCompanyProperties;
  const onScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    const isBottom = scrollHeight - scrollTop <= clientHeight + 50;
    if (isBottom && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };




  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-heading font-bold text-foreground">إدارة العقارات</h2>
          <p className="text-sm text-muted-foreground mt-1">إجمالي {allProperties} عقار</p>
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
      {properties.length > 0 ? <div
        onScroll={onScroll}
        className="h-[calc(100vh-400px)] overflow-y-auto"
      >
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {properties?.map((prop) => (
            <Property key={prop?._id} {...prop} />
          ))}
        </div>

        {isFetchingNextPage && (
          <div className="col-span-full flex justify-center py-4">
            <Loader2Icon className="animate-spin" />
          </div>
        )}
      </div> : properties.length === 0 && !isPending ? <EmptyBox
        icon={<House className="w-10 h-10 text-muted-foreground/50" />}
        title="لا توجد عقارات" /> : isPending ? <div className="flex items-center justify-center h-full">
          <Loader2 className="animate-spin" />
        </div> : null}
      <AddPropertyModal />
    </div>
  );
};

export default Properties;
