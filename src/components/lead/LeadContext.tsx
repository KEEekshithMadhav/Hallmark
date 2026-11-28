"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { ConfigurationOption, EnquiryType } from "@/data/project";

const STORAGE_KEY = "hallmark_altus_dossier_unlocked_v1";
const STORAGE_EVENT = "hallmark_altus_storage_sync";

interface StoredUnlockState {
  unlocked: boolean;
  leadId: string | null;
}

const DEFAULT_SNAPSHOT: StoredUnlockState = { unlocked: false, leadId: null };
let cachedRaw: string | null = null;
let cachedParsed: StoredUnlockState = DEFAULT_SNAPSHOT;

function getUnlockSnapshot(): StoredUnlockState {
  if (typeof window === "undefined") return DEFAULT_SNAPSHOT;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = DEFAULT_SNAPSHOT;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw) as { unlocked?: boolean; leadId?: string };
    cachedParsed = {
      unlocked: Boolean(parsed.unlocked),
      leadId: parsed.leadId ?? null,
    };
    return cachedParsed;
  } catch {
    return DEFAULT_SNAPSHOT;
  }
}

function getServerUnlockSnapshot(): StoredUnlockState {
  return DEFAULT_SNAPSHOT;
}

function subscribeUnlockStore(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handleChange = () => callback();
  window.addEventListener("storage", handleChange);
  window.addEventListener(STORAGE_EVENT, handleChange);
  return () => {
    window.removeEventListener("storage", handleChange);
    window.removeEventListener(STORAGE_EVENT, handleChange);
  };
}

export interface OpenModalOptions {
  preferredConfiguration?: ConfigurationOption;
  enquiryType?: EnquiryType;
  requireEmail?: boolean;
  sourceSection?: string;
  heading?: string;
  subheading?: string;
}

interface LeadContextValue {
  isModalOpen: boolean;
  modalOptions: OpenModalOptions;
  isUnlocked: boolean;
  unlockedLeadId: string | null;
  openLeadModal: (options?: OpenModalOptions) => void;
  closeLeadModal: () => void;
  markUnlocked: (leadId: string) => void;
}

const LeadContext = createContext<LeadContextValue | null>(null);

export function LeadProvider({ children }: { children: ReactNode }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalOptions, setModalOptions] = useState<OpenModalOptions>({
    preferredConfiguration: "3 BHK",
    enquiryType: "Private Consultation & Pricing",
    requireEmail: false,
    sourceSection: "hero",
  });

  const unlockState = useSyncExternalStore(
    subscribeUnlockStore,
    getUnlockSnapshot,
    getServerUnlockSnapshot
  );

  const openLeadModal = useCallback((options?: OpenModalOptions) => {
    setModalOptions({
      preferredConfiguration: options?.preferredConfiguration ?? "3 BHK",
      enquiryType: options?.enquiryType ?? "Private Consultation & Pricing",
      requireEmail: options?.requireEmail ?? false,
      sourceSection: options?.sourceSection ?? "modal",
      heading: options?.heading,
      subheading: options?.subheading,
    });
    setIsModalOpen(true);
  }, []);

  const closeLeadModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  const markUnlocked = useCallback((leadId: string) => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ unlocked: true, leadId })
      );
      window.dispatchEvent(new Event(STORAGE_EVENT));
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, []);

  return (
    <LeadContext.Provider
      value={{
        isModalOpen,
        modalOptions,
        isUnlocked: unlockState.unlocked,
        unlockedLeadId: unlockState.leadId,
        openLeadModal,
        closeLeadModal,
        markUnlocked,
      }}
    >
      {children}
    </LeadContext.Provider>
  );
}

export function useLeadContext() {
  const ctx = useContext(LeadContext);
  if (!ctx) {
    throw new Error("useLeadContext must be used inside LeadProvider");
  }
  return ctx;
}
