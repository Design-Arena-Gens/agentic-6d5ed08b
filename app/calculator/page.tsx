import Estimator from "@/components/Estimator";
import Tracker from "@/components/Tracker";

export default function Calculator() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Earnings Calculator + Daily Tracker</h1>
      <p className="text-gray-600">Apni reality ke hisaab se numbers adjust karo. Goal ko weekly check karo.</p>
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="rounded-lg border p-4 bg-white shadow-sm">
          <h2 className="font-semibold mb-3">Estimator</h2>
          <Estimator />
        </div>
        <div className="rounded-lg border p-4 bg-white shadow-sm">
          <h2 className="font-semibold mb-3">Tracker</h2>
          <Tracker />
        </div>
      </div>
    </div>
  )
}
