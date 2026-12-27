import { useEffect, useState } from "react";
import { getErrorMessage } from "../api/banksApi";

function useFetch(request, deps) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;   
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
  }, deps);

  return { data, loading, error, setData };
}

export default useFetch;
