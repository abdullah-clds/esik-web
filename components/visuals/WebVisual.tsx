export default function WebVisual() {
  return (
    <div
      className="group relative aspect-[4/3] w-full overflow-hidden border border-stone/15 bg-anthracite"
      aria-hidden="true"
    >
      <div className="flex items-center gap-2 border-b border-stone/10 bg-ink/50 px-4 py-3">
        <span className="h-2 w-2 rounded-full bg-stone/30" />
        <span className="h-2 w-2 rounded-full bg-stone/30" />
        <span className="h-2 w-2 rounded-full bg-stone/30" />
        <div className="label ml-3 flex-1 truncate border border-stone/15 px-3 py-1 text-stone/40">
          eşik.com/dijital-sistem
        </div>
      </div>

      <div className="grid h-[calc(100%-41px)] grid-cols-6 gap-2 p-4">
        <div className="col-span-6 h-7 bg-stone/10 transition-colors duration-300 group-hover:bg-bronze/25" />
        <div className="col-span-2 row-span-3 bg-stone/10" />
        <div className="col-span-4 h-24 bg-stone/[0.07] transition-transform duration-500 ease-out group-hover:-translate-y-1" />
        <div className="col-span-2 h-16 bg-bronze/20" />
        <div className="col-span-2 h-16 bg-stone/[0.07]" />
        <div className="col-span-6 h-px bg-stone/15" />
        <div className="col-span-3 h-10 bg-stone/[0.07]" />
        <div className="col-span-3 h-10 bg-stone/[0.07]" />
      </div>
    </div>
  );
}
