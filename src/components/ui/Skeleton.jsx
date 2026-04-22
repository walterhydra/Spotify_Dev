export const Skeleton = ({ className }) => {
  return (
    <div className={`bg-[#282828] animate-pulse rounded ${className}`}></div>
  );
};

export const CardSkeleton = () => (
  <div className="w-[180px] p-4 rounded-lg bg-[#181818] flex flex-col gap-4">
    <Skeleton className="w-full aspect-square" />
    <Skeleton className="h-4 w-3/4" />
    <Skeleton className="h-3 w-1/2" />
  </div>
);

export const RowSkeleton = () => (
  <div className="flex items-center gap-4 px-4 py-2">
    <Skeleton className="h-4 w-4" />
    <Skeleton className="h-10 w-10" />
    <div className="flex-1 flex flex-col gap-2">
      <Skeleton className="h-4 w-1/3" />
      <Skeleton className="h-3 w-1/4" />
    </div>
    <Skeleton className="h-4 w-12" />
  </div>
);
