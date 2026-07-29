import DashboardSidebar from "@/components/DashboardSidebar";
import DashboardHeader from "@/components/DashboardHeader";
import { Button } from "@/components/ui/button";
import { Search, Plus, Filter, Grid3X3, List, House, Loader, Scroll } from "lucide-react";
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
  const { data: propResponse, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery<{
    properties: PropertyType[],
    page: number,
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
  console.log(properties);


  const onScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;


    if (scrollHeight - scrollTop <= clientHeight + 50) {
      console.log("fetch next");
      if (hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    }
  };



  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-heading font-bold text-foreground">إدارة العقارات</h2>
          <p className="text-sm text-muted-foreground mt-1">إجمالي {properties.length} عقار</p>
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
        <Button variant="outline" size="sm" className="gap-2">
          <Filter className="w-4 h-4" />
          فلترة
        </Button>
        <div className="flex items-center border border-border rounded-lg overflow-hidden">
          <button onClick={() => setViewMode("grid")} className={`p-2 ${viewMode === "grid" ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground"}`}>
            <Grid3X3 className="w-4 h-4" />
          </button>
          <button onClick={() => setViewMode("list")} className={`p-2 ${viewMode === "list" ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground"}`}>
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>
      {viewMode === "grid" ? (
        properties.length > 0 ? <div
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
              <Loader className="animate-spin" />
            </div>
          )}
        </div> : properties.length === 0 ? <EmptyBox
          icon={<House className="w-10 h-10 text-muted-foreground/50" />}
          title="لا توجد عقارات" /> : null) : (<p>fsdgdfg</p>
        // <div className="glass-card rounded-xl overflow-hidden">
        //   <table className="w-full text-sm">
        //     <thead>
        //       <tr className="border-b border-border bg-muted/30">
        //         <th className="text-right py-3 px-4 text-muted-foreground font-medium">العقار</th>
        //         <th className="text-right py-3 px-4 text-muted-foreground font-medium">الموقع</th>
        //         <th className="text-right py-3 px-4 text-muted-foreground font-medium">النوع</th>
        //         <th className="text-right py-3 px-4 text-muted-foreground font-medium">السعر</th>
        //         <th className="text-right py-3 px-4 text-muted-foreground font-medium">الحالة</th>
        //         <th className="text-right py-3 px-4 text-muted-foreground font-medium">المساحة</th>
        //       </tr>
        //     </thead>
        //     <tbody>
        //       {properties.map((prop) => (
        //         <tr key={prop.id} className="border-b border-border/50 hover:bg-muted/50 transition-colors cursor-pointer">
        //           <td className="py-3 px-4 font-medium text-foreground">{prop["property-name"]}</td>
        //           <td className="py-3 px-4 text-muted-foreground">{prop.location}</td>
        //           <td className="py-3 px-4 text-muted-foreground">{prop["property-type"]}</td>
        //           <td className="py-3 px-4 font-heading font-semibold text-primary">{prop.price} ر.س</td>
        //           <td className="py-3 px-4"><span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusColor[prop.status]}`}>{prop.status}</span></td>
        //           <td className="py-3 px-4 text-muted-foreground">{prop.area} م²</td>
        //         </tr>
        //       ))}
        //     </tbody>
        //   </table>
        // </div>
      )}
      <AddPropertyModal />
    </div>
  );
};

export default Properties;
