const formatPrice = (val) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(val)

export default function ResultPanel({ features, inputs, result, loading }) {
  return (
    <>
      {/* Price card */}
      <div className="mt-8 rounded-2xl border border-zinc-800 bg-black p-8 flex items-center justify-center min-h-[220px]">
        {loading ? (
          <p className="text-zinc-500 text-lg">Menghitung...</p>
        ) : result ? (
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.2em] text-zinc-500 mb-4">
              Estimated Price
            </p>
            <h3 className="text-5xl md:text-6xl font-bold tracking-tight">
              {formatPrice(result)}K
            </h3>
            <p className="mt-4 text-sm text-zinc-500">
              estimasi harga dalam ribu USD
            </p>
          </div>
        ) : (
          <p className="text-zinc-600 text-center text-sm">
            Hasil prediksi akan muncul di sini
          </p>
        )}
      </div>

      {/* Input summary */}
      <div className="mt-6 rounded-2xl border border-zinc-800 bg-black p-6">
        <h3 className="text-sm font-medium mb-5 text-zinc-300">Ringkasan Input</h3>
        <div className="space-y-3">
          {features.map((feat) => (
            <div key={feat.key} className="flex items-center justify-between text-sm">
              <span className="text-zinc-500">{feat.label}</span>
              <span className="text-white font-medium">
                {inputs[feat.key] ? `${inputs[feat.key]} ${feat.unit}` : '—'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
