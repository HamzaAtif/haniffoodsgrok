import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type QuoteItem = { id: string; name: string };

type QuoteApi = {
  items: QuoteItem[];
  open: boolean;
  setOpen: (open: boolean) => void;
  add: (item: QuoteItem) => void;
  remove: (id: string) => void;
  clear: () => void;
  has: (id: string) => boolean;
};

const QuoteContext = createContext<QuoteApi | null>(null);
const STORAGE_KEY = "hanif-event-quote";

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<QuoteItem[]>([]);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as unknown;
        if (Array.isArray(parsed)) {
          setItems(
            parsed.filter(
              (item): item is QuoteItem =>
                !!item &&
                typeof item === "object" &&
                typeof (item as QuoteItem).id === "string" &&
                typeof (item as QuoteItem).name === "string",
            ),
          );
        }
      }
    } catch {
      /* ignore damaged storage */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, ready]);

  const api = useMemo<QuoteApi>(
    () => ({
      items,
      open,
      setOpen,
      add: (item) => {
        setItems((prev) => (prev.some((p) => p.id === item.id) ? prev : [...prev, item]));
        setOpen(true);
      },
      remove: (id) => setItems((prev) => prev.filter((p) => p.id !== id)),
      clear: () => setItems([]),
      has: (id) => items.some((p) => p.id === id),
    }),
    [items, open],
  );

  return <QuoteContext.Provider value={api}>{children}</QuoteContext.Provider>;
}

export function useQuote() {
  const ctx = useContext(QuoteContext);
  if (!ctx) throw new Error("useQuote must be used inside QuoteProvider");
  return ctx;
}
