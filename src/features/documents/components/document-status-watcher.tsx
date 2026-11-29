"use client";

import { useEffect, useRef } from "react";
import { toast } from "sonner";

import type { DocumentStatus } from "../../../types/document";
import { useDocuments } from "../queries";

/**
 * Renders nothing. Watches the first page of documents, which keeps polling while any
 * document is PROCESSING, and shows one toast when a document that was processing
 * becomes READY or FAILED.
 */
export function DocumentStatusWatcher() {
  const { data } = useDocuments({});
  const previous = useRef<Map<string, DocumentStatus>>(new Map());

  useEffect(() => {
    if (!data) return;

    for (const item of data.documents) {
      if (previous.current.get(item.id) !== "PROCESSING") continue;
      if (item.status === "READY") {
        toast.success(`${item.title} is ready`);
      } else if (item.status === "FAILED") {
        toast.error(`${item.title} could not be processed`, {
          description: item.errorMessage ?? undefined,
        });
      }
    }

    previous.current = new Map(
      data.documents.map((item) => [item.id, item.status]),
    );
  }, [data]);

  return null;
}
