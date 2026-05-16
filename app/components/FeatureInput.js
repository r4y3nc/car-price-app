export default function FeatureInput({ features, inputs, errors, onChange }) {
  return (
    <div className="space-y-6">
      {features.map((feat) => (
        <div key={feat.key}>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium text-zinc-200">{feat.label}</label>
            <span className="text-xs text-zinc-500">{feat.unit}</span>
          </div>
          <input
            type="number"
            step={feat.step}
            min={feat.min}
            max={feat.max}
            placeholder={feat.placeholder}
            value={inputs[feat.key] ?? ''}
            onChange={e => onChange(feat.key, e.target.value)}
            className="w-full rounded-xl border border-zinc-800 bg-black px-4 py-3 text-white placeholder:text-zinc-600 outline-none transition focus:border-white"
          />
          {errors[feat.key] && (
            <p className="mt-2 text-xs text-red-400">{errors[feat.key]}</p>
          )}
        </div>
      ))}
    </div>
  )
}
