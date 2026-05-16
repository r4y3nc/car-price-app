'use client'

import { useState, useEffect } from 'react'
import FeatureInput from './components/FeatureInput'
import ResultPanel  from './components/ResultPanel'
import CreatorCard  from './components/CreatorCard'

let onnxSession = null

const FEATURES = [
  { key: 'Horsepower',      label: 'Tenaga Kuda',      unit: 'HP',         placeholder: 'cth: 150',  min: 55,   max: 450,  step: 1   },
  { key: 'Engine_size',     label: 'Kapasitas Mesin',  unit: 'Liter',      placeholder: 'cth: 2.0',  min: 1.0,  max: 8.0,  step: 0.1 },
  { key: 'Curb_weight',     label: 'Berat Kosong',     unit: '(x100 lbs)', placeholder: 'cth: 3.6',  min: 1.895,max: 5.572,step: 0.1 },
  { key: 'Fuel_capacity',   label: 'Kapasitas Tangki', unit: 'galon',      placeholder: 'cth: 15.0', min: 10.3, max: 32.0, step: 0.5 },
  { key: 'Width',           label: 'Lebar Mobil',      unit: 'inch',       placeholder: 'cth: 70',   min: 62.6, max: 79.9, step: 0.1 },
  { key: 'Fuel_efficiency', label: 'Efisiensi BBM',    unit: 'MPG',        placeholder: 'cth: 28',   min: 15.0, max: 45.0, step: 0.5 },
]

const FEATURE_ORDER = [
  'Horsepower', 'Engine_size', 'Curb_weight',
  'Fuel_capacity', 'Width', 'Fuel_efficiency',
]

export default function Home() {
  const [inputs, setInputs]         = useState({})
  const [result, setResult]         = useState(null)
  const [loading, setLoading]       = useState(false)
  const [errors, setErrors]         = useState({})
  const [modelReady, setModelReady] = useState(false)
  const [modelError, setModelError] = useState(null)

  useEffect(() => {
    async function loadModel() {
      try {
        const ort = await import('onnxruntime-web')
        onnxSession = await ort.InferenceSession.create(
          '/model/car_price_model.onnx',
          { executionProviders: ['wasm'] }
        )
        setModelReady(true)
      } catch (err) {
        console.error('Gagal load model ONNX:', err)
        setModelError('Model tidak ditemukan. Pastikan car_price_model.onnx ada di /public/model/')
      }
    }
    loadModel()
  }, [])

  const handleChange = (key, value) => {
    setInputs(prev => ({ ...prev, [key]: value }))
    setErrors(prev => ({ ...prev, [key]: '' }))
  }

  const validate = () => {
    const newErrors = {}
    FEATURES.forEach(f => {
      const val = parseFloat(inputs[f.key])
      if (!inputs[f.key] || isNaN(val))        newErrors[f.key] = 'Wajib diisi'
      else if (val < f.min || val > f.max)     newErrors[f.key] = `Rentang: ${f.min} - ${f.max}`
    })
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async () => {
    if (!validate() || !onnxSession) return
    setLoading(true)
    setResult(null)
    try {
      const ort        = await import('onnxruntime-web')
      const inputArray = FEATURE_ORDER.map(k => parseFloat(inputs[k]) || 0)
      const tensor     = new ort.Tensor('float32', Float32Array.from(inputArray), [1, FEATURE_ORDER.length])
      const output     = await onnxSession.run({ float_input: tensor })
      const outputKey  = Object.keys(output)[0]
      const price      = parseFloat(output[outputKey].data[0]).toFixed(2)
      setResult(price)
    } catch (err) {
      console.error('Inferensi gagal:', err)
      setModelError('Prediksi gagal. Cek konsol untuk detail.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-6xl">

        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
            Car Price Prediction
          </h1>
          <p className="mt-3 text-sm text-zinc-400">
            Masukkan spesifikasi kendaraan untuk memperkirakan harga mobil
          </p>
          {modelError ? (
            <p className="mt-3 text-xs text-red-400">{modelError}</p>
          ) : !modelReady ? (
            <p className="mt-3 text-xs text-zinc-500">Memuat model...</p>
          ) : (
            <p className="mt-3 text-xs text-emerald-500">✓ Model siap</p>
          )}
        </div>

        {/* Main Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 border border-zinc-800 rounded-3xl overflow-hidden bg-zinc-950">

          {/* LEFT — Input */}
          <div className="p-8 md:p-10 border-b md:border-b-0 md:border-r border-zinc-800">
            <div className="mb-8">
              <h2 className="text-xl font-medium">Input Spesifikasi</h2>
              <p className="text-sm text-zinc-500 mt-1">Lengkapi seluruh data kendaraan</p>
            </div>

            <FeatureInput
              features={FEATURES}
              inputs={inputs}
              errors={errors}
              onChange={handleChange}
            />

            <button
              onClick={handleSubmit}
              disabled={loading || !modelReady}
              className="mt-8 w-full rounded-xl border border-white bg-white px-5 py-3 text-sm font-medium text-black transition hover:bg-zinc-200 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {loading ? 'Menghitung...' : !modelReady ? 'Memuat Model...' : 'Hitung Harga'}
            </button>
          </div>

          {/* RIGHT — Result */}
          <div className="p-8 md:p-10 flex flex-col">
            <div>
              <h2 className="text-xl font-medium">Hasil Prediksi</h2>
              <p className="mt-1 text-sm text-zinc-500">
                Estimasi harga kendaraan berdasarkan input
              </p>
            </div>

            <ResultPanel
              features={FEATURES}
              inputs={inputs}
              result={result}
              loading={loading}
            />

            <CreatorCard
              name="Icep Septian Fajar"
              npm="237006056"
            />
          </div>

        </div>

        {/* Footer */}
        <div className="mt-6 text-center text-xs text-zinc-600">
          Model: Linear Regression · Dataset: Car Sales · Deployment: ONNX Runtime Web
        </div>

      </div>
    </main>
  )
}
