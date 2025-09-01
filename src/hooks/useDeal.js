// Mail deal screen with stage progress
// simple hook to encapsulate deal state + localStorage
import { useEffect, useState } from "react";

const STORAGE_KEY = "bizmatch_deal_v1";

const defaultDeal = {
  id: "deal-1",
  title: "Buyer: Acme Capital ⇄ Seller: GreenTech Labs",
  stage: "Data Room",
  score: 78,
  buyer: {
    id: "buyer-1",
    name: "Acme Capital",
    logo: "https://via.placeholder.com/80",
  },
  seller: {
    id: "seller-1",
    name: "GreenTech Labs",
  },
  stages: [
    { id: "match", name: "Match & Intro", owner: "system", done: true },
    { id: "nda", name: "NDA", owner: "seller", done: true },
    { id: "data", name: "Initial Data Room", owner: "seller", done: false },
    { id: "val", name: "Buyer Validation", owner: "buyer", done: false },
    { id: "dd", name: "Due Diligence", owner: "both", done: false },
    { id: "offer", name: "Offer & Negotiation", owner: "both", done: false },
    { id: "close", name: "Closing", owner: "both", done: false },
  ],
  documents: [] // { id, name, aiSummary }
};

export function useDeal() {
  const [deal, setDeal] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : defaultDeal;
    } catch (e) {
      console.error("useDeal load error", e);
      return defaultDeal;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(deal));
    } catch (e) {
      console.error("useDeal save error", e);
    }
  }, [deal]);

  const updateStageDone = (stageId, done = true) => {
    setDeal((d) => ({
      ...d,
      stages: d.stages.map((s) => (s.id === stageId ? { ...s, done } : s))
    }));
  };

  const addDocument = (doc) => {
    setDeal((d) => ({ ...d, documents: [doc, ...d.documents] }));
  };

  const removeDocument = (docId) => {
    setDeal((d) => ({ ...d, documents: d.documents.filter(x => x.id !== docId) }));
  };

  const setStage = (stageName) => {
    setDeal((d) => ({ ...d, stage: stageName }));
  };

  return {
    deal,
    setDeal,
    updateStageDone,
    addDocument,
    removeDocument,
    setStage
  };
}