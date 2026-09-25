export const EventBanner = ({ bannerType, dateMonth, dateDay, imageUrl }) => {
  const hasImage = Boolean(imageUrl)

  const renderVisual = (containerClass, title, detail) => (
    <div className={`relative w-full h-full ${containerClass}`}>
      {hasImage ? (
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover object-center brightness-90"
          onError={(e) => {
            e.target.style.display = "none"
          }}
        />
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.18),_transparent_40%)]" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-900/15 to-transparent" />
      <div className="absolute bottom-2.5 right-3 text-right">
        <span className="text-[11px] font-medium text-slate-200 bg-slate-900/80 px-2 py-0.5 rounded">
          {detail}
        </span>
      </div>
    </div>
  )

  return (
    <div className="relative w-full h-44 overflow-hidden rounded-t-xl bg-slate-900 select-none">
      <div className="absolute top-3 left-3 z-20 bg-white/95 backdrop-blur-xs rounded-lg px-2.5 py-1.5 shadow-sm text-center min-w-[44px] border border-slate-100">
        <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">
          {dateMonth}
        </span>
        <span className="block text-base font-bold text-slate-900 leading-none mt-0.5">
          {dateDay}
        </span>
      </div>

      {bannerType === "hackathon" && (
        <div className="relative w-full h-full bg-gradient-to-br from-slate-950 via-indigo-950 to-blue-900 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px]" />
          <svg className="absolute bottom-0 w-full h-20 text-blue-950/60" viewBox="0 0 400 100" preserveAspectRatio="none">
            <polygon points="0,100 20,40 50,70 80,30 110,60 140,20 170,50 210,15 250,55 280,35 320,65 360,25 400,60 400,100" fill="currentColor" />
          </svg>
          <div className="relative z-10 text-center">
            <span className="text-xl sm:text-2xl font-black tracking-widest text-white drop-shadow-md uppercase">
              HACKATHON
            </span>
            <div className="flex items-center justify-center gap-2 mt-1">
              <span className="w-8 h-0.5 bg-blue-400" />
              <span className="text-[10px] text-blue-200 tracking-widest">24-HOUR SPRINT</span>
              <span className="w-8 h-0.5 bg-blue-400" />
            </div>
          </div>
        </div>
      )}

      {bannerType === "talk" && renderVisual("bg-slate-800", "Auditorium presentation", "Auditorium Keynote")}
      {bannerType === "art" && renderVisual("bg-amber-950", "Artwork canvas", "Art & Expression")}
      {bannerType === "workshop" && renderVisual("bg-slate-900", "Workshop session", "Interactive Lab")}
      {bannerType === "pitch" && renderVisual("bg-blue-950", "Startup pitch stage", "Founder Showcase")}
      {bannerType === "fest" && renderVisual("bg-purple-950", "Campus music fest", "Campus Night")}

      {!bannerType && renderVisual("bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900", "Campus event", "Campus Event")}
    </div>
  )
}
