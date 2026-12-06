import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {
    const [state, setState] = useState(null);

    useEffect(() => {
        const controller = new AbortController();
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${encodeURIComponent(currency)}.json`,
            { signal: controller.signal })
            .then((response) => {
                if (!response.ok) throw new Error("Rate request failed");
                return response.json();
            })
            .then((response) => {
                if (!response[currency] || typeof response[currency] !== "object") {
                    throw new Error("Invalid rate response");
                }
                if (!controller.signal.aborted) setState({ currency, rates: response[currency] });
            })
            .catch(() => {
                if (!controller.signal.aborted) setState({ currency, error: true });
            });
        return () => controller.abort();
    }, [currency]);

    return {
        rates: state?.currency === currency ? state.rates ?? {} : {},
        error: state?.currency === currency && state.error,
        options: Object.keys(state?.rates ?? {}),
    };
}

export default useCurrencyInfo;
