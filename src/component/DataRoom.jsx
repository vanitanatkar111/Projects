// Data room (file uploaded) + mock AI analyze - (dataRoom.jsx + DocAnalyzer.jsx)
// src/components/DataRoom.jsx
import { useState } from "react";
import { analyzeFileMock } from "../services/ai";
import DocAnalyzer from "./DocAnalyzer";

export default function DataRoom({ documents = [], onUpload, onRemove }) {
  const [processing, setProcessing] = useState(false);
  const [activeDoc, setActiveDoc] = useState(null);

  const handleFile = async (file) => {
    if (!file) return;
    setProcessing(true);
    // fake analysis call
    try {
      const result = await analyzeFileMock(file);
      // attach the file name and result
      const doc = {
        id: result.id,
        name: result.name,
        summary: result.summary,
        metrics: result.metrics,
        redFlags: result.redFlags,
        processedAt: result.processedAt,
      };
      onUpload(doc);
      setActiveDoc(doc);
    } catch (e) {
      console.error("analyze error", e);
      alert("Error analyzing file (see console).");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <>
      <div className="space-y-4">
        <div className="bg-white p-4 rounded-lg border shadow-sm">
          <h3 className="font-semibold mb-2">Data Room</h3>
          <p className="text-sm text-gray-500 mb-3">
            Upload financials, contracts and supporting docs. Files are
            processed by AI to extract key info.
          </p>

          <div className="flex items-center space-x-3">
            <input
              id="file-upload"
              type="file"
              className="hidden"
              onChange={(e) => handleFile(e.target.files[0])}
            />
            <label
              htmlFor="file-upload"
              className="cursor-pointer inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded"
            >
              {processing ? "Processing..." : "Upload document"}
            </label>
            <button
              onClick={() => setActiveDoc(null)}
              className="px-3 py-2 bg-gray-100 rounded"
            >
              Clear selection
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="md:col-span-1">
            <div className="bg-white p-4 rounded-lg border shadow-sm">
              <h4 className="font-medium mb-2">Documents</h4>
              { documents.length === 0 ? (
                <p className="text-sm text-gray-500">
                  No documents uploaded yet.
                </p>
              ) : (
                <ul className="space-y-2">
                  { documents.map((d) => 
                  (<li key={d.id} className="flex items-center justify-between">
                    <button
                      onClick={() => setActiveDoc(d)}
                      className="text-left">
                      <div className="font-medium">{d.name}</div>
                      <div className="text-xs text-gray-500">
                        Processed: {new Date(d.processedAt).toLocaleString()}
                      </div>
                    </button>
                    ,
                    <div className="flex items-center space-x-2">
                      <button onClick={() => onRemove(d.id)} className="text-xs px-2 py-1 bg-red-100 text-red-700 rounded">Remove</button>
                    </div>
                  </li>
                   ))}
               </ul>
                )}
            </div>
          </div>

          <div className="md:col-span-2">
            {activeDoc ? (
              <DocAnalyzer doc={activeDoc} />
            ) : (
              <div className="bg-white p-6 rounded-lg border shadow-sm text-gray-500">
                <p>Select a document to view AI summary and red flags.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
