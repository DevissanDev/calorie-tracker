import { useState, ChangeEvent, FormEvent, Dispatch, useEffect } from "react"
import { v4 as uuidv4 } from 'uuid'
import { categories } from "../data/categories"
import type { Activity } from "../types"
import { ActivityActions, ActivityState } from "../reducers/activity-reducer"

type FormProps = {
  dispatch: Dispatch<ActivityActions>,
  state: ActivityState
}

const initialState : Activity = {
  id: uuidv4(),
  category: 1,
  name: '',
  calories: 0
}

export default function Form({dispatch, state} : FormProps) {

  const [activity, setActivity] = useState<Activity>(initialState)

  useEffect(() => {
    if(state.activeId) {
      const selectedActivity = state.activities.filter( stateActivity => stateActivity.id === state.activeId )[0]
      setActivity(selectedActivity)
    }
  }, [state.activeId])

  const handleChange = (e: ChangeEvent<HTMLSelectElement> | ChangeEvent<HTMLInputElement>) => {
    const isNumberField = ['category', 'calories'].includes(e.target.id)

    setActivity({
      ...activity,
      [e.target.id]: isNumberField ? +e.target.value : e.target.value
    })
  }

  const isValidActivity = () => {
    const { name, calories } = activity
    return name.trim() !== '' && calories > 0
  }
 
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    dispatch({type: 'save-activity', payload: {newActivity: activity}}) 
    setActivity({
      ...initialState,
      id: uuidv4()
    })
  }

  return (
    <form 
      className="space-y-4 rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-sm"
      onSubmit={handleSubmit}
    >
      <div className="grid grid-cols-1 gap-2">
          <label htmlFor="category" className="text-sm font-semibold text-slate-600">Categoría</label>
          <select
            className="border border-slate-200 p-2.5 rounded-lg w-full bg-white text-sm"
            id="category"
            value={activity.category}
            onChange={handleChange}
          >
            {categories.map(category => (
              <option
                key={category.id}
                value={category.id}
              >
                {category.name}
              </option>
            ))}
          </select>
      </div>

      <div className="grid grid-cols-1 gap-2">
          <label htmlFor="name" className="text-sm font-semibold text-slate-600">Actividad</label>
          <input
            id="name"
            type="text"
            className="border border-slate-200 p-2.5 rounded-lg text-sm"
            placeholder="Ej. Comida, Jugo de Naranja, Ensalada, Ejercicio, Pesas, Bicicleta"
            value={activity.name}
            onChange={handleChange}
          />
      </div>

      <div className="grid grid-cols-1 gap-2">
          <label htmlFor="calories" className="text-sm font-semibold text-slate-600">Calorias</label>
          <input
            id="calories"
            type="number"
            className="border border-slate-200 p-2.5 rounded-lg text-sm"
            placeholder="Calorias. ej. 300 o 500"
            value={activity.calories}
            onChange={handleChange}
          />
      </div>

      <input
        type="submit"
        className="bg-slate-900 hover:bg-slate-800 w-full py-2.5 font-semibold uppercase tracking-wide text-slate-50 cursor-pointer rounded-lg text-sm disabled:opacity-40"
        value={activity.category === 1 ? 'Guardar Comida' : 'Guardar Ejercicio'}
        disabled={!isValidActivity()}
      />

    </form>
  )
}
