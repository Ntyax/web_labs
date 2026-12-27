import { useEffect, useState } from "react";
import { getErrorMessage } from "../api/banksApi";

// Робить запит і відстежує три стани: data (результат), loading (чекаємо), error (помилка)
function useFetch(request, deps) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;   // якщо запит застарів (фільтри вже змінились) — ігноруємо відповідь
    setLoading(true);
    setError("");

    request()
      .then(result => {
        if (!ignore) setData(result);
      })
      .catch(err => {
        if (!ignore) setError(getErrorMessage(err));
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { data, loading, error, setData };
}

export default useFetch;
