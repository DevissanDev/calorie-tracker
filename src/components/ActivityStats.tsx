import { useMemo } from "react"
import type { Activity } from "../types"

type ActivityStatsProps = {
    activities: Activity[]
}

export default function ActivityStats({ activities }: ActivityStatsProps) {
    const stats = useMemo(() => {
        const totalActivities = activities.length
        const totalCalories = activities.reduce((total, activity) => total + activity.calories, 0)
        const averageCalories = totalActivities > 0 ? Math.round(totalCalories / totalActivities) : 0
        const maxCalories = totalActivities > 0 ? Math.max(...activities.map(activity => activity.calories)) : 0
        const minCalories = totalActivities > 0 ? Math.min(...activities.map(activity => activity.calories)) : 0
        const foodCount = activities.filter(activity => activity.category === 1).length
        const exerciseCount = activities.filter(activity => activity.category === 2).length

        return {
            totalActivities,
            totalCalories,
            averageCalories,
            maxCalories,
            minCalories,
            foodCount,
            exerciseCount
        }
    }, [activities])

    return (
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3">
                <p className="text-[10px] uppercase tracking-[0.25em] text-slate-500">Actividades</p>
                <p className="text-xl font-semibold text-slate-800">{stats.totalActivities}</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3">
                <p className="text-[10px] uppercase tracking-[0.25em] text-slate-500">Calorias</p>
                <p className="text-xl font-semibold text-slate-800">{stats.totalCalories}</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3">
                <p className="text-[10px] uppercase tracking-[0.25em] text-slate-500">Promedio</p>
                <p className="text-xl font-semibold text-slate-800">{stats.averageCalories}</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3">
                <p className="text-[10px] uppercase tracking-[0.25em] text-slate-500">Maxima</p>
                <p className="text-xl font-semibold text-slate-800">{stats.maxCalories}</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3">
                <p className="text-[10px] uppercase tracking-[0.25em] text-slate-500">Minima</p>
                <p className="text-xl font-semibold text-slate-800">{stats.minCalories}</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3">
                <p className="text-[10px] uppercase tracking-[0.25em] text-slate-500">Comida/Ejercicio</p>
                <p className="text-xl font-semibold text-slate-800">{stats.foodCount} / {stats.exerciseCount}</p>
            </div>
        </div>
    )
}
