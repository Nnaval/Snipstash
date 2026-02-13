"use client";

import { useState, useEffect, useRef } from "react";
import { Trash2 } from "lucide-react";
import { deleteCollection } from "@/lib/collection-actions";

export default function DeleteCollectionButton({ collectionId }) {
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  async function handleClick() {
    if (!confirming) {
      setConfirming(true);
      timeoutRef.current = setTimeout(() => setConfirming(false), 3000);
      return;
    }

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setDeleting(true);

    const result = await deleteCollection(collectionId);
    if (result?.error) {
      setDeleting(false);
      setConfirming(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={deleting}
      className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-all duration-200 ${
        confirming
          ? "bg-red-500/10 text-red-400 hover:bg-red-500/20"
          : "text-muted-foreground hover:bg-muted hover:text-foreground"
      } disabled:opacity-50`}
    >
      <Trash2 className="h-4 w-4" />
      {deleting ? "Deleting..." : confirming ? "Click to confirm" : "Delete"}
    </button>
  );
}
