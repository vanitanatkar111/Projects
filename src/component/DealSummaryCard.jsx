// Small deal summary widget
// src/components/DealSummaryCard.jsx

export default function DealSummaryCard({ deal, onOpenStage }) {
  const completed = deal.stages.filter((s) => s.done).length;
  const total = deal.stages.length;
  const progress = Math.round((completed / total) * 100);

  return (
    <div className="bg-white p-4 rounded-lg border shadow-sm space-y-3">
      <div className="flex items-center space-x-3">
        <img
          src={deal.buyer.log}
          alt={deal.buyer.name}
          className="w-12 h-12 rounded-full"
        />
        <div>
          <div className="font-semibold">{deal.title}</div>
          <div className="text-sm text-gray-500">
            Stage: {deal.stage} · Score: {deal.score}
          </div>
        </div>
      </div>

      <div>
        <div className="w-full bg-gray-100 rounded h-2 overflow-hidden">
          <div
            className="h-2 bg-indigo-600"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="text-xs text-gray-500 mt-1">{progress}% complete</div>
      </div>

      <div className="grid gap-2">
        {deal.stages.slice(0, 4).map((s) => (
          <button
            key={s.id}
            onClick={() => onOpenStage(s.id)}
            className="text-left text-sm px-2 py-1 bg-gray-50 rounded"
          >
            <div className="flex justify-between">
              <span>{s.name}</span>
              <span className="text-xs text-gray-500">
                {s.done ? "Done" : "Pending"}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
