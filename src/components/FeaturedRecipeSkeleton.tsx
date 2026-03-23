export default function FeaturedRecipeSkeleton() {
  return (
    <div className="card">
      <div className="relative w-[200px] h-[280px] rounded-[30px] bg-white overflow-hidden shadow-[0_12px_30px_0_#D6D6D680]">
        <div className="absolute w-full h-full shimmer" />
        <div className="relative flex flex-col h-full justify-between p-5 z-20">
          <div className="flex shrink-0 items-center w-fit rounded-full py-1 px-2 bg-white/20 backdrop-blur">
            <div className="w-4 h-4 rounded-full shimmer" />
            <div className="ml-2 w-6 h-3 rounded shimmer" />
          </div>
          <div className="flex flex-col gap-[6px]">
            <div className="w-32 h-6 rounded shimmer" />
            <div className="w-16 h-4 rounded shimmer" />
          </div>
        </div>
      </div>
    </div>
  );
}
