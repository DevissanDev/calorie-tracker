import { useCallback, useState, Dispatch } from "react"
import { Activity } from "../types"
import { categories } from "../data/categories"
import { PencilSquareIcon, XCircleIcon } from '@heroicons/react/24/outline'
import { ActivityActions } from "../reducers/activity-reducer"
import ActivityFilters from "./ActivityFilters"

type ActivityListProps = {
    activities: Activity[],
    dispatch: Dispatch<ActivityActions>
}

export default function ActivityList({activities, dispatch} : ActivityListProps) {
    const [filteredActivities, setFilteredActivities] = useState<Activity[]>(activities)

    const categoryName = (category: Activity['category']) =>
        categories.find(cat => cat.id === category)?.name ?? ""

    const handleFilteredChange = useCallback((nextFiltered: Activity[]) => {
        setFilteredActivities(nextFiltered)
    }, [])

    const hasActivities = activities.length > 0
    const hasResults = filteredActivities.length > 0

    return (
        <>
            <h2 className="text-xl font-semibold text-slate-800 uppercase tracking-[0.2em]">
                Comida y Actividades
            </h2>
            <ActivityFilters
                activities={activities}
                onFilteredChange={handleFilteredChange}
            />
        
            {!hasActivities ? 
                <p className="text-center my-5 text-slate-500">No hay actividades aun...</p> : 
                !hasResults ? (
                    <p className="text-center my-5 text-slate-500">No hay resultados con ese filtro.</p>
                ) :
                filteredActivities.map( activity => (
                    <div key={activity.id} className="mt-4 rounded-xl border border-slate-200 bg-white/90 p-4 shadow-sm flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="space-y-2"> 
                            <span className={`inline-flex rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white 
                            ${activity.category === 1 ? 'bg-emerald-600' : 'bg-amber-600'}`}>
                                {categoryName(+activity.category)}
                            </span>
                            <p className="text-lg font-semibold text-slate-800">{activity.name}</p>
                            <p className="text-sm font-semibold text-slate-500">
                                {activity.calories} Calorias
                            </p>
                        </div>

                        <div className="flex gap-3 items-center">
                            <button
                                onClick={() => dispatch({type: "set-activeId", payload: {id: activity.id}})}
                            >
                                <PencilSquareIcon
                                    className="h-6 w-6 text-slate-600"
                                />
                            </button>

                            <button
                                onClick={() => dispatch({type: "delete-activity", payload: {id: activity.id}})}
                            >
                                <XCircleIcon
                                    className="h-6 w-6 text-rose-500"
                                />
                            </button>
                        </div>
                    </div>
                ))}
        </>
    )
}
