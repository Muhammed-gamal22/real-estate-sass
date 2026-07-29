import { Skeleton } from "@/components/ui/skeleton";

export default function PropertyCardSkeleton() {
    return (
        <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
            <Skeleton className="h-52 w-full" />
            <div className="space-y-4 p-4">
                <div className="flex justify-end">
                    <Skeleton className="h-6 w-52" />
                </div>
                <div className="flex justify-end">
                    <Skeleton className="h-4 w-28" />
                </div>
                <div className="flex justify-between">
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-4 w-20" />
                </div>
                <div className="flex justify-end">
                    <Skeleton className="h-7 w-24" />
                </div>
            </div>
        </div>
    );
}