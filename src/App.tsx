import { useReducer, useEffect, useMemo } from 'react'
import Form from "./components/Form"
import { activityReducer, initialState } from './reducers/activity-reducer'
import ActivityList from './components/ActivityList'
import CalorieTracker from './components/CalorieTracker'

function App() {

    const [state, dispatch] = useReducer(activityReducer, initialState)

    useEffect(() => {
        localStorage.setItem('activities', JSON.stringify(state.activities))
    }, [state.activities])

    const canRestartApp = () => useMemo(() => state.activities.length, [state.activities])
    
    return (
        <div className="min-h-screen bg-gradient-to-b from-amber-50 via-stone-50 to-slate-100">
            <header className="bg-slate-900 text-slate-50">
                <div className="max-w-5xl mx-auto px-4 py-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <h1 className="text-lg font-semibold uppercase tracking-[0.2em]">
                        Contador de Calorias
                    </h1>

                    <button
                        className='bg-amber-300 hover:bg-amber-400 text-slate-900 px-3 py-1.5 font-semibold uppercase rounded-lg text-xs tracking-wide disabled:opacity-40'
                        disabled={!canRestartApp()}
                        onClick={() => dispatch({type: 'restart-app'})}
                    >
                        Reiniciar App
                    </button>
                </div>
            </header>

            <main className="max-w-5xl mx-auto px-4 py-6 space-y-6">
                <section className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
                    <Form 
                        dispatch={dispatch}
                        state={state}
                    />
                    <div className="rounded-2xl bg-slate-900/95 p-5 shadow-sm">
                        <CalorieTracker 
                            activities={state.activities}
                        />
                    </div>
                </section>

                <section>
                    <ActivityList 
                        activities={state.activities}
                        dispatch={dispatch}
                    />
                </section>
            </main>
        </div>
    )
}

export default App
