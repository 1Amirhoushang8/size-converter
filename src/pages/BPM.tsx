import { useState } from "react";

export default function BPM() {
  const [age, setAge] = useState(20);
  const [bpm, setBpm] = useState(0);

  const maxHR = 220 - age;

  const getZone = () => {
    const percent = (bpm / maxHR) * 100;

    if (percent < 50) return "Very Light (Warm-Up)";
    if (percent < 60) return "Light (Fat Burn)";
    if (percent < 70) return "Moderate (Cardio)";
    if (percent < 85) return "Hard (Endurance)";
    return "Maximum Effort (Athlete Zone)";
  };

  return (
    <div className="p-6 animate-fadeIn text-white">
      <h1 className="text-3xl mb-6 font-bold">BPM Zone Calculator</h1>

      <div className="space-y-4 bg-gray-800 p-6 rounded-xl shadow-xl">
        <input
          type="number"
          value={age}
          onChange={(e) => setAge(parseInt(e.target.value))}
          className="w-full p-3 rounded-lg bg-gray-700"
          placeholder="Your age"
        />

        <input
          type="number"
          value={bpm}
          onChange={(e) => setBpm(parseInt(e.target.value))}
          className="w-full p-3 rounded-lg bg-gray-700"
          placeholder="BPM"
        />

        <div className="text-xl font-semibold text-amber-300">
          Max HR: {maxHR}
        </div>

        <div className="text-2xl font-bold text-green-400 mt-3">
          Zone: {getZone()}
        </div>
      </div>
    </div>
  );
}
