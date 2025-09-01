// src/components/DealPage.js
import { useDeal } from "../hooks/useDeal";
import DataRoom from "./DataRoom";
import DealSummaryCard from "./DealSummaryCard";
import StagePanel from "./stagePanel";
import BackButton from "./BackButton";

export default function DealPage() {
  const { deal, updateStageDone, addDocument, removeDocument, setStage } =
    useDeal();

  const handleToggle = (stageId, done) => {
    updateStageDone(stageId, done);
  };

  const handleUpload = (doc) => {
    addDocument(doc);
    // if a doc is uploaded, set stage to Data Room and mark data stage partially done
    setStage("Data Room");
    updateStageDone("data", true);
  };

  const handleRemove = (id) => {
    removeDocument(id);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <header className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">{deal.title}</h1>
          <p className="text-sm text-gray-500">
            Match score: {deal.score} · Current stage: {deal.stage}
          </p>
        </div>
        <div className="space-x-2">
          <button className="px-4 py-2 bg-indigo-600 text-white rounded">
            Request POF
          </button>
          <button className="px-4 py-2 bg-green-500 text-white rounded">
            Start LOI
          </button>
        </div>
      </header>

      <div className="grid lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1 space-y-4">
          <DealSummaryCard deal={deal} onOpenStage={(id) => setStage(id)} />
          <div className="bg-white p-4 rounded-lg border shadow-sm">
            <h4 className="font-medium mb-2">Stages</h4>
            <div className="space-y-3">
              {deal.stages.map((s) => (
                <StagePanel key={s.id} stage={s} onToggle={handleToggle} />
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white p-4 rounded-lg border shadow-sm mb-4">
            <h3 className="font-semibold">Main</h3>
            <p className="text-sm text-gray-500">
              Active area: Data room and document analysis (AI).
            </p>
          </div>

          <DataRoom
            documents={deal.documents}
            onUpload={handleUpload}
            onRemove={handleRemove}
          />
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white p-4 rounded-lg border shadow-sm">
            <h4 className="font-medium">Quick Actions</h4>
            <div className="mt-3 space-y-2">
              <button className="w-full px-3 py-2 bg-indigo-600 text-white rounded">
                Request missing docs
              </button>
              <button className="w-full px-3 py-2 bg-gray-100 rounded">
                Share data-room link
              </button>
              <button className="w-full px-3 py-2 bg-yellow-100 rounded">
                Send reminder
              </button>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg border shadow-sm mt-4">
            <h4 className="font-medium">Timeline</h4>
            <ul className="text-sm text-gray-500 mt-2">
              <li>Match created · 3 days ago</li>
              <li>NDA signed · 2 days ago</li>
              <li>Document uploaded · just now</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="p-6">
        <BackButton />
      </div>
    </div>
  );
}
