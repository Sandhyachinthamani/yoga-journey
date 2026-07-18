interface DashboardProps {
  currentWeight: number;
  goalWeight: number;
  remaining: number;
  bmi: number;
  progress: number;
  startingWeight: number;
}

function Dashboard({
  currentWeight,
  goalWeight,
  remaining,
  bmi,
  progress,
  startingWeight,
}: DashboardProps) {
  const reducedWeight = startingWeight - currentWeight;

  const getBmiCategory = (bmi: number) => {
    if (bmi < 18.5) {
      return "Underweight";
    } else if (bmi < 25) {
      return "Healthy range ✅";
    } else if (bmi < 30) {
      return "Overweight";
    } else {
      return "Obesity range";
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-green-50 p-4 text-center">
        <h3 className="text-lg font-semibold text-green-700">
          🌿 Weight Journey
        </h3>

        <p className="mt-2 text-2xl font-bold text-gray-800">
          {currentWeight.toFixed(1)} kg
        </p>

        <p className="text-gray-600">Target: {goalWeight} kg</p>
      </div>

      <div className="rounded-xl border p-4">
        <div className="flex justify-between mb-2">
          <span className="font-semibold text-gray-700">Progress</span>

          <span className="text-gray-600">{progress.toFixed(0)}%</span>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-green-600 h-3 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="mt-3 text-center text-gray-600">
          You have reduced{" "}
          {reducedWeight > 0 ? reducedWeight.toFixed(1) : "0.0"} kg 🎉
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border p-3 text-center">
          <p className="text-sm text-gray-500">Remaining</p>
          <p className="font-bold text-gray-800">{remaining.toFixed(1)} kg</p>
        </div>

        <div className="rounded-xl border p-3 text-center">
          <p className="text-sm text-gray-500">BMI</p>
          <p className="font-bold text-gray-800">{bmi.toFixed(1)}</p>

          <p className="text-sm text-gray-600 mt-1">{getBmiCategory(bmi)}</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
