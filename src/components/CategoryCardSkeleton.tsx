export default function CategoryCardSkeleton() {
  return (
    <div className="flex flex-col w-fit min-w-[90px] rounded-[31px] p-[10px] pb-5 gap-[10px] text-center bg-white shadow-[0_12px_30px_0_#D6D6D680]">
      <div className="flex shrink-0 w-[70px] h-[70px] rounded-full shimmer" />
      <div className="h-4 rounded w-12 mx-auto shimmer" />
    </div>
  );
}
