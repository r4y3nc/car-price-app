export default function CreatorCard({ name, npm }) {
  return (
    <div className="mt-6 rounded-2xl border border-zinc-800 bg-black p-6">
      <p className="text-sm text-zinc-500 mb-4">Created By</p>
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-zinc-500">Nama</span>
          <span className="font-medium">{name}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-zinc-500">NPM</span>
          <span className="font-medium">{npm}</span>
        </div>
      </div>
    </div>
  )
}
