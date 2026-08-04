import { getData } from "@/services/services";
import { useQuery } from "@tanstack/react-query";
import { MapPin, Bed, Bath, Maximize } from "lucide-react";
import Property from "./Property";

const properties = [
  {
    title: "فيلا فاخرة في حي النرجس",
    location: "الرياض، حي النرجس",
    price: "3,500,000",
    beds: 5,
    baths: 4,
    area: 450,
    type: "فيلا",
    status: "متاح",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400&h=250&fit=crop",
  },
  {
    title: "شقة مودرن في حي الروضة",
    location: "جدة، حي الروضة",
    price: "850,000",
    beds: 3,
    baths: 2,
    area: 180,
    type: "شقة",
    status: "محجوز",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=250&fit=crop",
  },
  {
    title: "أرض تجارية على الشاطئ",
    location: "الدمام، حي الشاطئ",
    price: "5,200,000",
    beds: 0,
    baths: 0,
    area: 1200,
    type: "أرض",
    status: "متاح",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=250&fit=crop",
  },
];

const statusColor: Record<string, string> = {
  "متاح": "bg-success/10 text-success",
  "محجوز": "bg-warning/10 text-warning",
  "مباع": "bg-destructive/10 text-destructive",
};

const RecentProperties = () => {
  const { data: resData } = useQuery({
    queryKey: ["latestProperties"],
    queryFn: () => getData("/dashboard/latest_properties")
  })
  const latestProperties = resData?.latestProperties || [];
  return (
    <div className="animate-fade-in" style={{ animationDelay: "700ms" }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-heading font-semibold text-lg text-foreground">أحدث العقارات</h3>
        <button className="text-sm text-primary font-medium hover:underline">عرض الكل</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {latestProperties.map((prop) => (
          <Property {...prop} />
        ))}
      </div>
    </div>
  );
};

export default RecentProperties;
