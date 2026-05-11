type CalorieDisplayProps = {
    calories: number
    text: string
}

export default function CalorieDisplay({calories, text} : CalorieDisplayProps) {
  return (
    <div className="rounded-xl border border-slate-700/70 bg-slate-900/40 px-4 py-3 text-center">
        <p className="text-2xl font-semibold text-amber-200">{calories}</p>
        <p className="text-xs uppercase tracking-[0.25em] text-slate-300">{text}</p>
    </div>
  )
}
