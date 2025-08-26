import { create } from "zustand";
import { devtools } from "zustand/middleware";
import type { CryptoCurrency, CryptoPrice, Pair } from "./types";
import { getCryptos, getCurrentCryptoPrice } from "./services/CryptoService";

type CryptoStore = {
  cryptoCurrencies: CryptoCurrency[];
  result: CryptoPrice;
  loading: boolean;
  fetchCryptos: () => Promise<void>;
  fetchData: (pair: Pair) => Promise<void>;
};

export const useCryptoStore = create<CryptoStore>()(
  devtools(
    (set) => ({
      cryptoCurrencies: [],
      loading: false,
      result: {} as CryptoPrice,
      fetchCryptos: async () => {
        const cryptoCurrencies = await getCryptos();
        set(() => ({
          cryptoCurrencies,
        }));
      },
      fetchData: async (pair) => {
        set(() => ({
          loading: true,
        }));

        const result = await getCurrentCryptoPrice(pair);

        set(() => ({
          result,
          loading: false,
        }));
      },
    }),
    { name: "CryptoStore" }
  )
);
