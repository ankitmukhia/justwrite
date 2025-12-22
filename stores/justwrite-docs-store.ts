import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { createSelectors } from "./create-selectors";
import { get, set, del } from "idb-keyval";

export const generateSlug = (title: string) => {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-{2,}/g, "-")
    .replace(/^-+|-+$/g, "");
};

export const generateTimestamp = () => {
  return new Date().toISOString();
};

export const generateId = () => {
  return Math.random().toString(36).substring(2, 9);
};

export interface Docs {
  id: string;
  title: string;
  slug: string;
  description: string;
  content: string;
  timestamp: string;
  tags: string[];
}

interface JustWriteStates {
  docs: Docs[];
}

interface JustWriteActions {
  createDoc: (doc: Partial<Docs>) => Docs;
  updateDoc: (id: string, updates: Partial<Docs>) => void;
  deleteDoc: (id: string) => void;
}

const useJustWriteDocsStoreBase = create<JustWriteStates & JustWriteActions>()(
  persist(
    (set, get) => ({
      docs: [
        {
          id: "1",
          title: "The Philosophy of Deep Work",
          slug: "the-philosophy-of-deep-work",
          description: "An essay on cognitive focus and productivity.",
          content:
            "In an age of constant distraction, the ability to perform deep work is becoming increasingly rare and valuable. Deep work is the ability to focus without distraction on a cognitively demanding task. It's a skill that allows you to quickly master complicated information and produce better results in less time.",
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          tags: ["Essay", "Productivity"],
        },
        {
          id: "2",
          title: "System Architecture Meeting",
          slug: "system-architecture-meeting",
          description:
            "Notes from the technical sync regarding the new microservices.",
          content:
            "Discussed transitioning the auth module to a separate service. Key takeaways: Use Redis for session caching, implement OAuth2 for third-party integrations, and ensure horizontal scalability for the database layer.",
          timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
          tags: ["Work", "Architecture"],
        },
        {
          id: "3",
          title: "Daily Journal: Reflections",
          slug: "daily-journal-reflections",
          description: "Personal thoughts on the progress of the week.",
          content:
            "Today was a breakthrough in understanding the state management flow. I finally grasped how the middleware interacts with the storage layer. Tomorrow's goal: polish the UI components and start writing unit tests.",
          timestamp: new Date(
            Date.now() - 3 * 24 * 60 * 60 * 1000,
          ).toISOString(),
          tags: ["Personal", "Journal"],
        },
      ],
      createDoc: (doc: Partial<Docs>) => {
        const { docs: currentDocs } = get();
        const id = doc.id || generateId();
        const newDoc: Docs = {
          id,
          title: doc.title || "Untitled",
          slug: doc.slug || generateSlug(doc.title || "Untitled"),
          description: doc.description || "",
          content: doc.content || "",
          timestamp: doc.timestamp || generateTimestamp(),
          tags: doc.tags || [],
        };
        set({ docs: [newDoc, ...currentDocs] });
        return newDoc;
      },
      updateDoc: (id: string, updates: Partial<Docs>) => {
        const { docs: currentDocs } = get();
        const updatedDocs = currentDocs.map((doc: Docs) => {
          if (doc.id === id) {
            const updatedDoc = { ...doc, ...updates };
            // Do not automatically update slug when title changes to preserve URL stability
            updatedDoc.timestamp = generateTimestamp();
            return updatedDoc;
          }
          return doc;
        });
        set({ docs: updatedDocs });
      },
      deleteDoc: (id: string) => {
        const { docs: currentDocs } = get();
        set({ docs: currentDocs.filter((doc: Docs) => doc.id !== id) });
      },
    }),
    {
      name: "justwrite",
      storage: createJSONStorage(() => ({
        getItem: async (key): Promise<string | null> => {
          const value = await get(key);
          return value || null;
        },
        setItem: async (key: string, value: string): Promise<void> => {
          await set(key, value);
        },
        removeItem: async (key: string): Promise<void> => {
          await del(key);
        },
      })),
    },
  ),
);

export const useJustWriteDocsStore = createSelectors(useJustWriteDocsStoreBase);
