//Mocked AI service to simulate document analysis- replace with API calls later.

export function analyzeFileMock(file) {
  // Returns a promise that resolves to an "analysis" after a delay
  return new Promise((resolve) => {
const name = file.name || "uploaded-file";
    // Simulated extraction (in reality you'd send file to backend)
    setTimeout(() => {
      const summary = `Auto-summary for ${name}: Key numbers extracted, main obligations identified, and top-level risk pointers.`;
      const metrics = {
        revenue: "$X (extracted)",
        ebitda: "$Y (extracted)",
        liabilities: "some liabilities flagged"
      };
      const redFlags = [
        "Unclear revenue breakdown",
        "Short-term payable spikes"
      ];
      resolve({
        id: Date.now(),
        name,
        summary,
        metrics,
        redFlags,
        processedAt: new Date().toISOString()
      });
    }, 1500 + Math.random() * 1500); // simulate variable processing time
  });
}