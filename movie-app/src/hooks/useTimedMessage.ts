import { useEffect, useState } from "react";

// Melding som automatisk fjernes etter en gitt tid (standard 3 sekunder).
// Returnerer [message, setMessage], slik som useState.
function useTimedMessage(duration = 3000) {
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => {
      setMessage("");
    }, duration);

    // Stopper timeren hvis meldingen endres eller komponenten fjernes
    return () => clearTimeout(timer);
  }, [message, duration]);

  return [message, setMessage] as const;
}

export default useTimedMessage;
