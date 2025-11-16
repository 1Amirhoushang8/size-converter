import { useState } from "react";

export default function Weight() {
  const [value, setValue] = useState(0);
  const [fromUnit, setFromUnit] = useState("kg");
  const [toUnit, setToUnit] = useState("lb");

  const convert = (val: number) => {
    if (fromUnit === toUnit) return val;

    const kg = {
      kg: val,
      g: val / 1000,
      lb: val / 2.20462,
      oz: val / 35.274,
    }[fromUnit] as number;

    const result = {
      kg: kg,
      g: kg * 1000,
      lb: kg * 2.20462,
      oz: kg * 35.274,
    }[toUnit];

    return Number(result.toFixed(4));
  };

  return (
    <div className="p-6 animate-fadeIn text-white">
      <h1 className="text-3xl mb-6 font-bold">Weight Converter</h1>

      <div className="space-y-4 bg-gray-800 p-6 rounded-xl shadow-xl">
        <input
          type="number"
          value={value}
          onChange={(e) => setValue(parseFloat(e.target.value))}
          className="w-full p-3 rounded-lg bg-gray-700 text-white outline-none"
          placeholder="Enter weight"
        />

        <div className="flex gap-4">
          <select
            value={fromUnit}
            onChange={(e) => setFromUnit(e.target.value)}
            className="p-3 bg-gray-700 rounded-lg"
          >
            <option value="kg">Kilogram</option>
            <option value="g">Gram</option>
            <option value="lb">Pound</option>
            <option value="oz">Ounce</option>
          </select>

          <select
            value={toUnit}
            onChange={(e) => setToUnit(e.target.value)}
            className="p-3 bg-gray-700 rounded-lg"
          >
            <option value="kg">Kilogram</option>
            <option value="g">Gram</option>
            <option value="lb">Pound</option>
            <option value="oz">Ounce</option>
          </select>
        </div>

        <div className="text-2xl font-semibold text-amber-300">
          Result: {convert(value)}
        </div>
      </div>
    </div>
  );
}
