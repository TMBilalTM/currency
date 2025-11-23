export interface CurrencyList {
  [key: string]: string;
}

export interface ExchangeRates {
  date: string;
  [key: string]: any; // The key is the currency code (e.g., "eur"), value is the rates object
}

const PRIMARY_BASE_URL = 'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1';
const FALLBACK_BASE_URL = 'https://latest.currency-api.pages.dev/v1';

async function fetchWithFallback<T>(endpoint: string): Promise<T> {
  try {
    const response = await fetch(`${PRIMARY_BASE_URL}${endpoint}`);
    if (!response.ok) {
      throw new Error(`Primary API failed: ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.warn('Primary API failed, switching to fallback...', error);
    try {
      const response = await fetch(`${FALLBACK_BASE_URL}${endpoint}`);
      if (!response.ok) {
        throw new Error(`Fallback API failed: ${response.statusText}`);
      }
      return await response.json();
    } catch (fallbackError) {
      console.error('Both APIs failed', fallbackError);
      throw new Error('Failed to fetch currency data from both primary and fallback sources.');
    }
  }
}

export async function getCurrencies(): Promise<CurrencyList> {
  return fetchWithFallback<CurrencyList>('/currencies.json');
}

export async function getExchangeRates(currencyCode: string): Promise<ExchangeRates> {
  // The API returns data in the format: { date: "...", [currencyCode]: { ...rates } }
  return fetchWithFallback<ExchangeRates>(`/currencies/${currencyCode.toLowerCase()}.json`);
}
