import { createContext, useContext } from "react";
export const LanguageContext = createContext(false);
export function useLanguage() {
  const en = useContext(LanguageContext);
  return { en, t: (pt: string, english: string) => (en ? english : pt) };
}
