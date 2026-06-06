export default function PageLoader() {
  return (
    <div
      className="page-loader fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#030712]"
      aria-hidden="true"
    >
      <p className="mb-5 text-lg font-semibold text-white">Trideb Kumar Pradhan</p>
      <div className="h-0.5 w-40 overflow-hidden rounded-full bg-slate-800">
        <div className="loader-bar h-full rounded-full" />
      </div>
    </div>
  )
}
