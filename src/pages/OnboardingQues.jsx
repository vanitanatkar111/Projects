import React, { useState, useEffect } from "react";
import BackButton from "../component/BackButton";



const QUESTIONS = {
  buyer: [
    { id: "b1", type: "choice", question: "What industries are you actively buying in?", options: ["Tech", "Retail", "Healthcare", "Services", "Other"] },
    { id: "b2", type: "number", question: "Target acquisition size (annual revenue, INR)?", placeholder: "e.g. 50,00,000" },
    { id: "b3", type: "choice", question: "Preferred deal structure?", options: ["Asset Purchase", "Share Purchase", "Earnout", "Undecided"] },
    { id: "b4", type: "multi", question: "Select regions you prefer:", options: ["Pune", "Mumbai", "Bangalore", "Hyderabad", "Anywhere in India"] },
    { id: "b5", type: "text", question: "Brief note on investment thesis or focus (optional)." }
  ],
  seller: [
    { id: "s1", type: "text", question: "Business name and short tagline" },
    { id: "s2", type: "number", question: "Last 12 months revenue (INR)?", placeholder: "e.g. 25,00,000" },
    { id: "s3", type: "choice", question: "Why are you selling?", options: ["Retirement", "New venture", "Strategic sale", "Other"] },
    { id: "s4", type: "choice", question: "Is there an existing management team to stay post-sale?", options: ["Yes", "No", "Partial"] },
    { id: "s5", type: "file", question: "Upload a traction or summary PDF (optional)" }
  ]
};

function useLocalStorage(key, initial) {
  const [state, setState] = useState(() => {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : initial;
  });
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(state));
  }, [key, state]);
  return [state, setState];
}

function RoleSelector({ onChoose }) {
  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-2xl shadow">
      <h2 className="text-2xl font-semibold mb-3">Welcome to BitzMatch...! Who are you?</h2>
      <p className="text-sm text-gray-600 mb-6">Choose the role that best describes you so we can tailor your onboarding experience.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button onClick={() => onChoose("buyer")} className="p-5 border rounded-lg hover:shadow-md text-left">
          <div className="text-xl font-medium">I'm a Buyer</div>
          <div className="text-sm text-gray-500 mt-1">Discover sellers & go through guided acquisition workflows.</div>
        </button>
        <button onClick={() => onChoose("seller")} className="p-5 border rounded-lg hover:shadow-md text-left">
          <div className="text-xl font-medium">I'm a Seller</div>
          <div className="text-sm text-gray-500 mt-1">List your business and initiate conversations with prospective buyers.</div>
        </button>
      </div>
    </div>
  );
}

function ProgressBar({ step, total }) {
  const pct = Math.round((step / total) * 100);
  return (
    <div className="w-full bg-gray-200 rounded-full h-2">
      <div className="h-2 rounded-full bg-teal-400" style={{ width: `${pct}%` }} />
    </div>
  );
}

function Question({ q, value, onChange }) {
  if (q.type === "choice") {
    return (
      <div>
        <label className="block font-medium mb-2">{q.question}</label>
        <div className="flex flex-wrap gap-2">
          {q.options.map((opt) => (
            <button
              type="button"
              key={opt}
              onClick={() => onChange(opt)}
              className={`px-3 py-1.5 rounded-full border ${value === opt ? "bg-teal-400 text-white" : "bg-white text-gray-700"}`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    );
  }
  if (q.type === "multi") {
    const arr = Array.isArray(value) ? value : [];
    const toggle = (opt) => {
      if (arr.includes(opt)) onChange(arr.filter((a) => a !== opt));
      else onChange([...arr, opt]);
    };
    return (
      <div>
        <label className="block font-medium mb-2">{q.question}</label>
        <div className="flex flex-wrap gap-2">
          {q.options.map((opt) => (
            <button key={opt} type="button" onClick={() => toggle(opt)} className={`px-3 py-1.5 rounded-full border ${arr.includes(opt) ? "bg-teal-400 text-white" : "bg-white text-gray-700"}`}>
              {opt}
            </button>
          ))}
        </div>
      </div>
    );
  }
  if (q.type === "number") {
    return (
      <div>
        <label className="block font-medium mb-2">{q.question}</label>
        <input type="number" placeholder={q.placeholder || ""} value={value || ""} onChange={(e) => onChange(e.target.value)} className="w-full p-2 border rounded" />
      </div>
    );
  }
  if (q.type === "file") {
    return (
      <div>
        <label className="block font-medium mb-2">{q.question}</label>
        <input type="file" accept="application/pdf" onChange={(e) => onChange(e.target.files && e.target.files[0] ? e.target.files[0].name : null)} className="w-full" />
        {value ? <div className="text-sm mt-2 text-gray-600">Uploaded: {value}</div> : null}
      </div>
    );
  }
  // default text
  return (
    <div>
      <label className="block font-medium mb-2">{q.question}</label>
      <textarea value={value || ""} onChange={(e) => onChange(e.target.value)} placeholder={q.placeholder || ""} className="w-full p-2 border rounded min-h-[80px]" />
    </div>
  );
}

function Review({ answers, onEdit }) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Review your answers</h3>
      <div className="bg-gray-50 p-4 rounded">
        {Object.entries(answers).map(([k, v]) => (
          <div key={k} className="mb-3">
            <div className="text-sm text-gray-500">{k}</div>
            <div className="text-md">{Array.isArray(v) ? v.join(", ") : v?.toString?.() || "â€”"}</div>
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <button onClick={() => onEdit()} className="px-4 py-2 bg-teal-500 text-white rounded">Edit</button>
      </div>
    </div>
  );
}

function OnboardingWizard({ role, onFinish }) {
  const questions = QUESTIONS[role];
  const total = questions.length + 1; // +1 for review step
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useLocalStorage(`onboard_${role}`, {});

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step]);

  const q = questions[step - 1];
  const handleChange = (val) => {
    if (!q) return;
    setAnswers((s) => ({ ...s, [q.id + "__" + q.question]: val }));
  };

  const canNext = () => {
    if (!q) return true; // review
    const val = answers[q.id + "__" + q.question];
    // Basic validation: required unless optional
    if (q.type === "text" || q.type === "number" || q.type === "choice") return val !== undefined && val !== null && val !== "";
    return true;
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-2xl shadow">
      <div className="mb-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold">{role === "buyer" ? "Buyer" : "Seller"} Onboarding</h2>
            <div className="text-sm text-gray-500">Step {Math.min(step, total)} of {total}</div>
          </div>
          <div className="w-48">
            <ProgressBar step={Math.min(step, total)} total={total} />
          </div>
        </div>
      </div>

      <div className="mt-4">
        {step <= questions.length ? (
          <div className="space-y-4">
            <Question q={q} value={answers[q.id + "__" + q.question]} onChange={handleChange} />
          </div>
        ) : (
          <Review answers={answers} onEdit={() => setStep(1)} />
        )}
      </div>

      <div className="mt-6 flex justify-between">
        <button disabled={step === 1} onClick={() => setStep((s) => Math.max(1, s - 1))} className={`px-4 py-2 rounded ${step === 1 ? "bg-gray-200 text-gray-500" : "bg-white border"}`}>
          Back
        </button>

        {step <= questions.length ? (
          <div className="flex gap-2">
            <button onClick={() => { setStep(total); }} className="px-4 py-2 rounded bg-white border">Skip to Review</button>
            <button disabled={!canNext()} onClick={() => setStep((s) => s + 1)} className={`px-4 py-2 rounded ${canNext() ? "bg-teal-500 text-white" : "bg-gray-200 text-gray-500"}`}>
              Next
            </button>
          </div>
        ) : (
          <div className="flex gap-2">
            <button onClick={() => { localStorage.setItem(`completed_onboard_${role}`, JSON.stringify({ when: new Date().toISOString(), answers })); onFinish(answers); }} className="px-4 py-2 rounded bg-teal-600 text-white">Finish & Save</button>
            <button onClick={() => { setAnswers({}); localStorage.removeItem(`onboard_${role}`); }} className="px-4 py-2 rounded bg-white border">Clear</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [role, setRole] = useLocalStorage("bizmatch_role", null);
  const [completed, setCompleted] = useLocalStorage("bizmatch_completed", {});

  const handleFinish = (answers) => {
    setCompleted((c) => ({ ...c, [role]: answers }));
    alert("Onboarding complete! You can update your profile later in Settings.");
    // You could redirect to dashboard here
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 p-6">
      <header className="max-w-6xl mx-auto mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-teal-400 flex items-center justify-center text-white font-bold">BM</div>
          <div>
            <div className="font-semibold">BitzMatch</div>
            <div className="text-xs text-gray-500">Match. Meet. Acquire.</div>
          </div>
        </div>
        <div className="text-sm text-gray-600">{role ? `You selected: ${role}` : "No role selected"}</div>
      </header>

      <main className="max-w-6xl mx-auto">
        {!role ? (
          <RoleSelector onChoose={(r) => setRole(r)} />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <OnboardingWizard role={role} onFinish={handleFinish} />
            </div>

            <aside className="space-y-4">
              <div className="p-4 bg-white rounded shadow">
                <h4 className="font-semibold">Why we ask these questions</h4>
                <p className="text-sm text-gray-600">We tailor matches and workflow guidance to speed up deal sourcing and evaluation. You can always edit these later.</p>
              </div>

              <div className="p-4 bg-white rounded shadow">
                <h4 className="font-semibold">Progress</h4>
                <div className="text-sm text-gray-600">You will save answers locally â€” they persist across sessions.</div>
              </div>

              <div className="p-4 bg-white rounded shadow">
                <h4 className="font-semibold">Need help?</h4>
                <div className="text-sm text-gray-600">Contact support or schedule an onboarding session with our team.</div>
                <button className="mt-3 px-3 py-1 bg-teal-500 text-white rounded">Contact Support</button>
              </div>
            </aside>
          </div>
        )}

        {role ? (
          <div className="mt-6 flex gap-2">
            <button onClick={() => setRole(null)} className="px-3 py-2 bg-white border rounded">Change Role</button>
            <button onClick={() => { setRole(null); setCompleted({}); localStorage.clear(); }} className="px-3 py-2 bg-red-100 text-red-700 rounded">Reset All</button>
          </div>
        ) : null}
      </main>
          <div className="p-6">
                      <BackButton />
                      </div>    
    </div>
  );
}