import { useLoader } from "@/app/context/LoaderContext";

export const useApi = () => {
  const { setLoading } = useLoader();

  const apiFetch = async (url: string, options?: any) => {
    try {
      setLoading(true);

      const res = await fetch(url, options);
      const data = await res.json();

      return data;
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return { apiFetch };
};