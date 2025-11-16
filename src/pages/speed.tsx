import { useState } from "react";

export default function Speed() {
  const [value, setValue] = useState(0);
  const [fromUnit, setFromUnit] = useState("kmh");
  const [toUnit, setToUnit] = useState("ms");

  const convert = (val: number) => {
    if (fromUnit === toUnit) return val;

    const ms = {
      kmh: val / 3.6,
      ms: val,
      mph: val / 2.23694,
    }[fromUnit] as number;

    const result = {
      kmh: ms * 3.6,
      ms: ms,
      mph: ms * 2.23694,
    }[toUnit];

    return Number(result.toFixed(4));
  };

  return (
    <div className="p-6 animate-fadeIn text-white">
      <h1 className="text-3xl mb-6 font-bold">Speed Converter</h1>

      <div className="space-y-4 bg-gray-800 p-6 rounded-xl shadow-xl">
        <input
          type="number"
          value={value}
          onChange={(e) => setValue(parseFloat(e.target.value))}
          className="w-full p-3 rounded-lg bg-gray-700"
        />

        <div className="flex gap-4">
          <select
            value={fromUnit}
            onChange={(e) => setFromUnit(e.target.value)}
            className="p-3 bg-gray-700 rounded-lg"
          >
            <option value="kmh">Km/h</option>
            <option value="ms">m/s</option>
            <option value="mph">mph</option>
          </select>

          <select
            value={toUnit}
            onChange={(e) => setToUnit(e.target.value)}
            className="p-3 bg-gray-700 rounded-lg"
          >
            <option value="kmh">Km/h</option>
            <option value="ms">m/s</option>
            <option value="mph">mph</option>
          </select>
        </div>

        <div className="text-2xl font-semibold text-amber-300">
          Result: {convert(value)}
        </div>
      </div>
    </div>
  );
}
