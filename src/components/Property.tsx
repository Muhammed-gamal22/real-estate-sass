import { PropertyType } from '@/types'
import { MapPin, Bed, Bath, Maximize, MoreVertical } from 'lucide-react'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteData } from '@/services/services';


const Property = ({ prop, isLatest }: { prop: PropertyType, isLatest?: boolean }) => {
  const statusColor: Record<string, string> = {
    "متاح": "bg-success/10 text-success border-success/20",
    "محجوز": "bg-warning/10 text-warning border-warning/20",
    "مباع": "bg-destructive/10 text-destructive border-destructive/20",
  };

  const [showMenu, setShowMenu] = useState(false);
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { mutate: deleteMutate, isPending: deletePending } = useMutation({
    mutationFn: (id: string) =>
      deleteData(`/properties/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["properties"] })
    }
  })
  return (
    <div key={prop?._id} className="glass-card rounded-xl overflow-hidden group cursor-pointer hover:shadow-md transition-shadow">
      <div className="relative h-48 overflow-hidden">
        <img src={prop?.property_photos?.[0]?.url?.toString() || ""} alt={prop?.property_name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className={`px-2.5 py-1 rounded-lg text-xs font-medium border ${statusColor[prop?.property_status]}`}>{prop?.property_status}</span>
          <span className="px-2.5 py-1 rounded-lg text-xs font-medium bg-card/80 backdrop-blur-sm text-foreground">{prop?.property_type}</span>
        </div>
        <button onClick={() => {
          setShowMenu(!showMenu)
        }} className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-card/80 backdrop-blur-sm flex items-center justify-center text-muted-foreground hover:text-foreground">
          <MoreVertical className="w-4 h-4" />
          {
            showMenu && (
              <div className="absolute   top-8 right-6 w-full h-full z-[9999999]">
                <div className="bg-white p-2 inline-block text-right w-[200px] rounded-lg">
                  <button onClick={() => {
                    navigate(`${isLatest ? "properties/" : ""}${prop?._id}`)
                    setShowMenu(false)
                  }} className="w-full hover:bg-primary hover:text-white rounded-md p-2 text-right">عرض</button>
                  <button onClick={() => {
                    navigate(`${isLatest ? "properties/" : ""}${prop?._id}/edit`)
                    setShowMenu(false)
                  }} className="w-full hover:bg-primary hover:text-white rounded-md p-2 text-right">تعديل</button>
                  <button onClick={() => {
                    deleteMutate(prop?._id)
                    setShowMenu(false)
                  }} disabled={deletePending} className="w-full hover:bg-destructive hover:text-white rounded-md p-2 text-right">حذف</button>
                </div>
              </div>
            )
          }
        </button>


      </div>
      <div className="p-4">
        <h4 className="font-heading font-semibold text-foreground mb-1">{prop.property_name}</h4>
        <div className="flex items-center gap-1 text-muted-foreground text-sm mb-3">
          <MapPin className="w-3.5 h-3.5" />
          <span>{prop.property_location}</span>
        </div>
        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
          {prop.property_beds > 0 && <div className="flex items-center gap-1"><Bed className="w-3.5 h-3.5" /><span>{prop.property_beds} غرف</span></div>}
          {prop.property_baths > 0 && <div className="flex items-center gap-1"><Bath className="w-3.5 h-3.5" /><span>{prop.property_baths} حمام</span></div>}
          <div className="flex items-center gap-1"><Maximize className="w-3.5 h-3.5" /><span>{prop.property_space} م²</span></div>
        </div>
        <p className="text-lg font-heading font-bold text-primary">{prop.property_price} <span className="text-sm font-normal text-muted-foreground">ر.س</span></p>
      </div>
    </div>
  )
}

export default Property