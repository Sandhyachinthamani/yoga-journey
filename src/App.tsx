import Dashboard from "./components/dashboard";
import { useEffect, useRef, useState } from "react";

function App() {
  const [currentWeight, setCurrentWeight] = useState(0);
  const [weightInput, setWeightInput] = useState("");

  const [history, setHistory] = useState<{ date: string; weight: number }[]>(
    [],
  );

  const [heightInput, setHeightInput] = useState("");
  const [currentWeightInput, setCurrentWeightInput] = useState("");
  const [goalWeightInput, setGoalWeightInput] = useState("");

  const [userProfile, setUserProfile] = useState({
    height: 0,
    startingWeight: 0,
    goalWeight: 0,
  });

  const [hasProfile, setHasProfile] = useState(false);

  const isLoaded = useRef(false);

  const goalWeight = userProfile.goalWeight;
  const height = userProfile.height / 100;

  const enteredHeight = Number(heightInput) / 100;

  const minHealthyWeight =
    enteredHeight > 0 ? (18.5 * enteredHeight * enteredHeight).toFixed(1) : "";

  const maxHealthyWeight =
    enteredHeight > 0 ? (24.9 * enteredHeight * enteredHeight).toFixed(1) : "";

  const suggestedGoalWeight =
    enteredHeight > 0
      ? (((18.5 + 24.9) / 2) * enteredHeight * enteredHeight).toFixed(1)
      : "";

  // Load profile
  useEffect(() => {
    const savedProfile = localStorage.getItem("user-profile");

    if (savedProfile) {
      setTimeout(() => {
        const profile = JSON.parse(savedProfile);

        setUserProfile(profile);
        setHasProfile(true);
      }, 0);
    }
  }, []);

  // Load weight history
  useEffect(() => {
    const savedHistory = localStorage.getItem("weight-history");

    if (savedHistory) {
      const parsedHistory = JSON.parse(savedHistory);

      setTimeout(() => {
        setHistory(parsedHistory);

        if (parsedHistory.length > 0) {
          const latestWeight = parsedHistory[parsedHistory.length - 1].weight;

          setCurrentWeight(latestWeight);
          setWeightInput(latestWeight.toString());
        }

        isLoaded.current = true;
      }, 0);
    } else {
      isLoaded.current = true;
    }
  }, []);

  // Save history
  useEffect(() => {
    if (isLoaded.current) {
      localStorage.setItem("weight-history", JSON.stringify(history));
    }
  }, [history]);

  useEffect(() => {
  if (suggestedGoalWeight) {
    setGoalWeightInput(suggestedGoalWeight);
  }
}, [suggestedGoalWeight]);

  const remaining = currentWeight > 0 ? currentWeight - goalWeight : 0;

  console.log(userProfile);
console.log(currentWeight);
console.log(goalWeight);

  const progress =
  currentWeight > 0 &&
  userProfile.startingWeight > userProfile.goalWeight
    ? Math.max(
        0,
        Math.min(
          100,
          ((userProfile.startingWeight - currentWeight) /
            (userProfile.startingWeight - userProfile.goalWeight)) *
            100
        )
      )
    : 0;

  const bmi = currentWeight > 0 ? currentWeight / (height * height) : 0;

  const saveProfile = () => {
    if (!heightInput || !currentWeightInput || !goalWeightInput) {
  alert("Please complete all details.");
  return;
}

if (Number(goalWeightInput) >= Number(currentWeightInput)) {
  alert("Goal weight must be less than your current weight.");
  return;
}
    const profile = {
      height: Number(heightInput),
      startingWeight: Number(currentWeightInput),
      goalWeight: Number(goalWeightInput),
    };

    setUserProfile(profile);

    localStorage.setItem("user-profile", JSON.stringify(profile));

    setHasProfile(true);

    setCurrentWeight(profile.startingWeight);
    setWeightInput(profile.startingWeight.toString());

    setHistory([
      {
        date: new Date().toISOString().split("T")[0],
        weight: profile.startingWeight,
      },
    ]);
  };

  const editProfile = () => {
    setHeightInput(userProfile.height.toString());
    setCurrentWeightInput(userProfile.startingWeight.toString());
    setGoalWeightInput(userProfile.goalWeight.toString());

    setHasProfile(false);
  };

  const startFresh = () => {
    localStorage.removeItem("user-profile");
    localStorage.removeItem("weight-history");

    setUserProfile({
      height: 0,
      startingWeight: 0,
      goalWeight: 0,
    });

    setHistory([]);
    setCurrentWeight(0);
    setWeightInput("");

    setHasProfile(false);
    setHeightInput("");
    setCurrentWeightInput("");
    setGoalWeightInput("");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-md mx-auto bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-4xl font-bold text-green-700 text-center">
          🌿 Yoga Journey
        </h1>

        <p className="text-gray-500 mt-2 mb-6 text-center">
          Track your wellness journey every day
        </p>

        {!hasProfile ? (
          <div>
            <h2 className="text-xl font-semibold text-center mb-4">
              Start Your Journey 🌿
            </h2>

            <input
              type="number"
              placeholder="Height (cm)"
              value={heightInput}
              onChange={(e) => setHeightInput(e.target.value)}
              className="w-full rounded-xl border p-3 mb-3"
            />

            <input
              type="number"
              placeholder="Current weight (kg)"
              value={currentWeightInput}
              onChange={(e) => setCurrentWeightInput(e.target.value)}
              className="w-full rounded-xl border p-3 mb-3"
            />

            {enteredHeight > 0 && (
              <div className="rounded-xl bg-green-50 border border-green-200 p-4 mb-4">
                <p className="font-semibold text-green-700">
                  Healthy Weight Range
                </p>

                <p>
                  {minHealthyWeight} kg – {maxHealthyWeight} kg
                </p>

                <div className="mt-3">
                  <p className="text-sm text-gray-600">
                    Recommended Target Weight: {suggestedGoalWeight} kg
                  </p>

                  <div className="mt-4">
  <label className="block text-sm font-medium text-gray-700 mb-2">
    Target Weight (kg)
  </label>

  <input
    type="number"
    step="0.1"
    value={goalWeightInput}
    onChange={(e) => setGoalWeightInput(e.target.value)}
    className="w-full rounded-xl border border-gray-300 p-3"
  />
</div>

<div className="mt-4">
  <label className="block text-sm font-medium text-gray-700 mb-2">
    Target Weight (kg)
  </label>

  <input
    type="number"
    step="0.1"
    value={goalWeightInput}
    onChange={(e) => setGoalWeightInput(e.target.value)}
    className="w-full rounded-xl border p-3 mb-4"
  />
</div>

                  {goalWeightInput && (
                    <p className="mt-3 text-center font-medium text-green-700">
                      🎯 Selected Target: {goalWeightInput} kg
                    </p>
                  )}
                </div>
              </div>
            )}

            <button
              onClick={saveProfile}
              className="w-full rounded-xl bg-green-600 py-3 text-white font-semibold"
            >
              Start Journey 🌱
            </button>
          </div>
        ) : (
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4 text-center">
              Dashboard
            </h2>

            <Dashboard
              currentWeight={currentWeight}
              goalWeight={goalWeight}
              remaining={remaining}
              bmi={bmi}
              progress={progress}
              startingWeight={userProfile.startingWeight}
            />

            <div className="flex gap-3 mt-4">
              <button
                onClick={editProfile}
                className="flex-1 rounded-xl bg-blue-500 py-2 text-white"
              >
                ✏️ Edit Details
              </button>

              <button
                onClick={startFresh}
                className="flex-1 rounded-xl bg-red-500 py-2 text-white"
              >
                🔄 Start Fresh
              </button>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Today's Weight (kg)
              </label>

              <input
                type="number"
                step="0.1"
                value={weightInput}
                onChange={(e) => setWeightInput(e.target.value)}
                className="w-full rounded-xl border p-3"
              />

              <button
                onClick={() => {
                  const weight = Number(weightInput);

                  setCurrentWeight(weight);

                  setHistory([
                    ...history,
                    {
                      date: new Date().toISOString().split("T")[0],
                      weight,
                    },
                  ]);
                }}
                className="mt-4 w-full rounded-xl bg-green-600 py-3 text-white font-semibold"
              >
                💚 Log Today's Weight
              </button>
            </div>

            <div className="mt-8">
              <h3 className="text-lg font-semibold mb-3">Weight History</h3>

              {history.length === 0 ? (
                <p className="text-gray-500 text-center">
                  No weight entries yet 🌿
                </p>
              ) : (
                <div className="space-y-2">
                  {history.map((item, index) => (
                    <div
                      key={index}
                      className="flex justify-between rounded-lg border p-3"
                    >
                      <span>{new Date(item.date).toLocaleDateString()}</span>

                      <span>{item.weight.toFixed(1)} kg</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
