import { useMemo } from "react";
import { useCryptoStore } from "../store";
import Spinner from "./Spinner";

export default function CryptoPriceDisplay() {
  const result = useCryptoStore((state) => state.result);
  const isLoading = useCryptoStore((state) => state.loading);
  const hasResult = useMemo(() => Object.keys(result).length !== 0, [result]);
  return (
    <div className="result-wrapper">
      {isLoading ? (
        <Spinner />
      ) : (
        hasResult && (
          <>
            <h2>Cotizacion</h2>
            <div className="result">
              <img
                className="image"
                src={`https://cryptocompare.com${result.IMAGEURL}`}
                alt="Imagen Cryptomoneda"
              />
              <div>
                <p>
                  Precio: <span>{result.PRICE}</span>
                </p>
                <p>
                  Precio más alto hoy: <span>{result.HIGHDAY}</span>
                </p>
                <p>
                  Precio más bajo hoy: <span>{result.LOWDAY}</span>
                </p>
                <p>
                  Cambio en últimas 24H: <span>{result.CHANGE24HOUR}</span>
                </p>
                <p>
                  Ultima Actualizacion: <span>{result.LASTUPDATE}</span>
                </p>
              </div>
            </div>
          </>
        )
      )}
    </div>
  );
}
