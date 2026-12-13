import { useEffect, useRef, useState } from "react";

type LocationState = { coords?: GeolocationCoordinates; pending?: boolean; error?: string };

export function useNearby(enabled: boolean) {
  const [state, set] = useState<LocationState>({});
  const request = useRef(0);
  useEffect(() => {
    if (!enabled) {
      request.current++;
      set({});
    }
  }, [enabled]);
  useEffect(() => {
    return () => {
      request.current++;
    };
  }, []);
  function locate() {
    const id = ++request.current;
    const finish = (next: LocationState) => {
      if (request.current === id) set(next);
    };
    if (!window.isSecureContext)
      return finish({ error: "Abra o site em HTTPS para usar a localização." });
    if (!navigator.geolocation)
      return finish({
        error: "Este navegador não oferece localização. Escolha o bairro nos filtros.",
      });
    set({ pending: true });
    try {
      navigator.geolocation.getCurrentPosition(
        ({ coords }) => finish({ coords }),
        ({ code }) =>
          finish({
            error:
              code === 1
                ? "Permita o acesso à localização nas configurações do navegador ou escolha o bairro nos filtros."
                : code === 3
                  ? "A localização demorou demais. Tente novamente ou escolha um bairro."
                  : "Não conseguimos localizar você. Ative a localização do dispositivo e tente novamente.",
          }),
        { enableHighAccuracy: true, timeout: 12000, maximumAge: 30000 },
      );
    } catch {
      finish({ error: "O navegador bloqueou a localização. Escolha o bairro nos filtros." });
    }
  }
  return { ...state, locate };
}
