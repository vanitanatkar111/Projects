
// src/components/DocAnalyzer.jsx
import React from "react";
 
export default function DocAnalyzer({ doc }) {
  if (!doc) return null;
 
  return (
    <><div className="bg-white p-4 rounded-lg border shadow-sm">
         <h3> {doc.name}</h3><p className="text-sm text-gray-700 mb-3">{doc.summary}</p><div className="mb-3">
              <h4 className="font-medium">Extracted metrics</h4>
              <pre className="text-sm bg-gray-50 p-2 rounded text-gray-800">
                  {JSON.stringify(doc.metrics, null, 2)}
              </pre>
          </div><div>
              <h4 className="font-medium">Red flags</h4>
              <ul className="list-disc ml-5 text-sm text-red-600">
                  {doc.redFlags && doc.redFlags.map((r, i) => <li key={i}>{r}</li>)}
              </ul>
          </div><div className="mt-4 text-sm text-gray-500">
              <small>Processed: {new Date(doc.processedAt).toLocaleString()}</small>
          </div> </div>
          </>
  );
}