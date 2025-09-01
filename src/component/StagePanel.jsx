// Reusable stage UI
// src/components/StagePanel.jsx


export default function StagePanel({ stage, onToggle }) {
  const ownerLabel =
    stage.owner === "seller"
      ? "Seller"
      : stage.owner === "buyer"
      ? "Buyer"
      : "System / Both";

  return (
    <div className="bg-white rounded-lg p-4 border shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          {" "}
          <h4>{stage.name}</h4>
          <p className="text-sm text-gray-500">Owner: {ownerLabel}</p>
        </div>
        <div className="flex items-center space-x-2">
          <span
            className={`px-2 py-1 text-sm rounded ${
              stage.done
                ? "bg-green-100 text-green-800"
                : "bg-yellow-100 text-yellow-800"
            }`}
          >
            {stage.done ? "Done" : "Pending"}
          </span>
          <button
            onClick={() => onToggle(stage.id, !stage.done)}
            className="text-sm px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-700"
          >
            {stage.done ? "Undo" : "Mark Done"}
          </button>
        </div>
      </div>
    </div>
  );
}
