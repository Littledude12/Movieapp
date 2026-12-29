import { useCallback, useEffect, useState } from "react";

// Melding som automatisk fjernes etter en gitt tid (standard 3 sekunder).
// Returnerer [message, setMessage], slik som useState.
function useTimedMessage(duration = 3000) {
  // id økes ved hver ny melding, slik at timeren startes på nytt
  // også når samme tekst settes flere ganger etter hverandre
  const [state, setState] = useState({ text: "", id: 0 });

  useEffect(() => {
    if (!state.text) return;

    const timer = setTimeout(() => {
      setState((prev) => ({ ...prev, text: "" }));
    }, duration);

    // Stopper timeren hvis meldingen endres eller komponenten fjernes
    return () => clearTimeout(timer);
  }, [state, duration]);

  const setMessage = useCallback((text: string) => {
    setState((prev) => ({ text, id: prev.id + 1 }));
  }, []);

  return [state.text, setMessage] as const;
}

export default useTimedMessage;
