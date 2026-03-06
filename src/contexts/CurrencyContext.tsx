import { createContext, useContext, useState, type ReactNode } from "react";

export type CurrencyCode = "USD" | "INR" | "EUR" | "GBP" | "JPY" | "AUD" | "CAD";

interface CurrencyInfo {
  code: CurrencyCode;
  symbol: string;
  rate: number;
}

const CURRENCIES: Record<CurrencyCode, CurrencyInfo> = {
  USD: { code: "USD", symbol: "$", rate: 1 },
  INR: { code: "INR", symbol: "₹", rate: 83 },
  EUR: { code: "EUR", symbol: "€", rate: 0.92 },
  GBP: { code: "GBP", symbol: "£", rate: 0.79 },
  JPY: { code: "JPY", symbol: "¥", rate: 150 },
  AUD: { code: "AUD", symbol: "A$", rate: 1.52 },
  CAD: { code: "CAD", symbol: "C$", rate: 1.36 },
};

interface CurrencyContextType {
  currency: CurrencyInfo;
  setCurrency: (code: CurrencyCode) => void;
  convert: (usd: number) => number;
  format: (usd: number) => string;
  allCurrencies: CurrencyInfo[];
}

const CurrencyContext = createContext<CurrencyContextType | null>(null);

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [code, setCode] = useState<CurrencyCode>("USD");
  const currency = CURRENCIES[code];

  const convert = (usd: number) => {
    const converted = usd * currency.rate;
    return currency.code === "JPY" ? Math.round(converted) : Math.round(converted * 100) / 100;
  };

  const format = (usd: number) => {
    const val = convert(usd);
    return `${currency.symbol}${val.toLocaleString()}`;
  };

  return (
    <CurrencyContext.Provider value={{
      currency,
      setCurrency: setCode,
      convert,
      format,
      allCurrencies: Object.values(CURRENCIES),
    }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error("useCurrency must be used within CurrencyProvider");
  return ctx;
}
