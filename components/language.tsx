"use client";

import {
  createContext,
  startTransition,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Check, ChevronDown, Globe2 } from "lucide-react";
import {
  isLocale,
  languages,
  type Locale,
  type Messages,
} from "@/data/languages";
import english from "@/data/locales/en";
import { profile } from "@/data/portfolio";

const preferenceKey = "ahkur-language";
type Translation = { locale: Locale; t: Messages };
const LanguageContext = createContext<
  | (Translation & {
      choose: (locale: Locale) => Promise<boolean>;
    })
  | null
>(null);

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("Missing LanguageProvider");
  return context;
}

async function dictionary(locale: Locale): Promise<Messages> {
  if (locale === "en") return english;
  return (await import(`../data/locales/${locale}.ts`)).default;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [translation, setTranslation] = useState<Translation>({
    locale: "en",
    t: english,
  });
  const request = useRef(0);

  useEffect(() => {
    let active = true;
    try {
      const saved = localStorage.getItem(preferenceKey);
      if (isLocale(saved) && saved !== "en") {
        dictionary(saved)
          .then((t) => {
            if (active && !request.current) {
              startTransition(() => setTranslation({ locale: saved, t }));
            }
          })
          .catch(() => {
            /* Keep the prerendered English page offline. */
          });
      }
    } catch {
      /* Storage is optional in private browsing. */
    }
    return () => {
      active = false;
    };
  }, []);

  useLayoutEffect(() => {
    document.documentElement.lang = translation.locale;
    document.documentElement.dir = translation.locale === "ar" ? "rtl" : "ltr";
  }, [translation]);

  async function choose(locale: Locale) {
    const id = ++request.current;
    let t: Messages;
    try {
      t = await dictionary(locale);
    } catch {
      return false;
    }
    if (id !== request.current) return true;
    setTranslation({ locale, t });
    try {
      localStorage.setItem(preferenceKey, locale);
    } catch {
      /* Still switch this page. */
    }
    return true;
  }

  return (
    <LanguageContext.Provider value={{ ...translation, choose }}>
      <title>{`${profile.name} | ${translation.t.role}`}</title>
      {children}
    </LanguageContext.Provider>
  );
}

export function LanguagePicker({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (value: boolean) => void;
}) {
  const { locale, t, choose } = useLanguage();
  const trigger = useRef<HTMLButtonElement>(null);
  const [failed, setFailed] = useState(false);
  return (
    <div
      className="language-picker"
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          event.preventDefault();
          onOpenChange(false);
          trigger.current?.focus();
        }
      }}
    >
      <button
        type="button"
        className="language-trigger"
        ref={trigger}
        aria-expanded={open}
        aria-controls="languages"
        aria-label={`${t.language} · ${languages.find((item) => item.code === locale)?.name}`}
        onClick={() => {
          setFailed(false);
          onOpenChange(!open);
        }}
      >
        <Globe2 size={17} aria-hidden="true" />
        <span>{locale.toUpperCase()}</span>
        <ChevronDown size={14} aria-hidden="true" />
      </button>
      <div
        className="language-panel"
        id="languages"
        role="group"
        aria-label={t.language}
        hidden={!open}
      >
        <div className="language-options" dir="ltr">
          {languages.map(({ code, name }) => (
            <button
              type="button"
              key={code}
              lang={code}
              aria-pressed={locale === code}
              onClick={async () => {
                setFailed(false);
                if (await choose(code)) {
                  onOpenChange(false);
                  trigger.current?.focus({ preventScroll: true });
                } else setFailed(true);
              }}
            >
              <bdi>{name}</bdi>
              {code === locale && <Check size={15} aria-hidden="true" />}
            </button>
          ))}
        </div>
        {failed && <p role="alert">{t.retry}</p>}
      </div>
    </div>
  );
}
