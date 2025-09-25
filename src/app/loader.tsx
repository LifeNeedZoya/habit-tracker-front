import { Skeleton } from "@/components/ui/skeleton";

const Loading = (rows: number = 3, cols: number = 3) => {
  return (
    <div className="w-full space-y-4">
      {Array.from({ length: rows }, (_, rowIndex) => (
        <div
          key={rowIndex}
          className="grid gap-4"
          style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}
        >
          {Array.from({ length: cols }, (_, colIndex) => (
            <div key={colIndex} className="flex items-center space-x-4">
              <Skeleton className="h-12 w-12 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default Loading;
