import { useState } from "react";

export default function Height() {
  const [value, setValue] = useState(0);
  const [fromUnit, setFromUnit] = useState("cm");
  const [toUnit, setToUnit] = useState("m");

  const convert = (val: number) => {
    if (fromUnit === toUnit) return val;

    const meters = {
      cm: val / 100,
      m: val,
      ft: val / 3.28084,
      inch: val / 39.3701,
    }[fromUnit] as number;

    const result = {
      cm: meters * 100,
      m: meters,
      ft: meters * 3.28084,
      inch: meters * 39.3701,
    }[toUnit];

    return Number(result.toFixed(4));
  };

  return (
    <div className="p-6 animate-fadeIn text-white">
      <h1 className="text-3xl mb-6 font-bold">Height Converter</h1>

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
            <option value="cm">Centimeter</option>
            <option value="m">Meter</option>
            <option value="ft">Feet</option>
            <option value="inch">Inch</option>
          </select>

          <select
            value={toUnit}
            onChange={(e) => setToUnit(e.target.value)}
            className="p-3 bg-gray-700 rounded-lg"
          >
            <option value="cm">Centimeter</option>
            <option value="m">Meter</option>
            <option value="ft">Feet</option>
            <option value="inch">Inch</option>
          </select>
        </div>

        <div className="text-2xl font-semibold text-amber-300">
          Result: {convert(value)}
        </div>
      </div>
    </div>
  );
}
