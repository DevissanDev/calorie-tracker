import { useEffect, useMemo, useState } from "react"
import type { Activity } from "../types"
import { categories } from "../data/categories"
import ActivityStats from "./ActivityStats"

type ActivityFiltersProps = {
    activities: Activity[]
    onFilteredChange: (filteredActivities: Activity[]) => void
}

export default function ActivityFilters({ activities, onFilteredChange }: ActivityFiltersProps) {
    const [searchTerm, setSearchTerm] = useState("")
    const [categoryFilter, setCategoryFilter] = useState("all")

    const normalizedSearch = searchTerm.trim().toLowerCase()

    const filteredActivities = useMemo(() => {
        return activities.filter(activity => {
            const matchesCategory = categoryFilter === "all"
                ? true
                : activity.category === Number(categoryFilter)
            const matchesSearch = normalizedSearch === ""
                ? true
                : activity.name.toLowerCase().includes(normalizedSearch)

            return matchesCategory && matchesSearch
        })
    }, [activities, categoryFilter, normalizedSearch])

    useEffect(() => {
        onFilteredChange(filteredActivities)
    }, [filteredActivities, onFilteredChange])

    return (
        <div className="mt-5 rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-sm">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-[1.2fr,0.8fr]">
                <div className="grid grid-cols-1 gap-2">
                    <label htmlFor="search" className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Buscar</label>
                    <input
                        id="search"
                        type="text"
                        className="border border-slate-200 p-2.5 rounded-lg text-sm"
                        placeholder="Buscar por nombre"
                        value={searchTerm}
                        onChange={(event) => setSearchTerm(event.target.value)}
                    />
                </div>
                <div className="grid grid-cols-1 gap-2">
                    <label htmlFor="categoryFilter" className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Categoria</label>
                    <select
                        id="categoryFilter"
                        className="border border-slate-200 p-2.5 rounded-lg bg-white text-sm"
                        value={categoryFilter}
                        onChange={(event) => setCategoryFilter(event.target.value)}
                    >
                        <option value="all">Todas</option>
                        {categories.map(category => (
                            <option key={category.id} value={category.id.toString()}>
                                {category.name}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <ActivityStats activities={filteredActivities} />
        </div>
    )
}
