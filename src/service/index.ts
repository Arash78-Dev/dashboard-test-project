import { GetUserResponse } from "@/service/model";
import axios from "axios";
import { useEffect, useState } from "react";

export const useFetch = <T>(url: string) => {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get<T>(url);
        setData(response.data);
      } catch (error) {
        setError(error as Error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [url]);

  return { data, isLoading, error };
};

export const useMutation = <T>(url: string) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const mutate = async (data?: T) => {
    setIsLoading(true);
    try {
      const response = await axios.get<T>(url, {
        params: data,
      });
      return response.data;
    } catch (error) {
      setError(error as Error);
    } finally {
      setIsLoading(false);
    }
  };

  return { mutate, isLoading, error };
};

export const useGetUser = () => {
  const { data, isLoading, error } = useFetch<GetUserResponse>(
    "https://randomuser.me/api/?results=1&nat=us"
  );

  return { data, isLoading, error };
};

export const useGetUserMutation = () => {
  const { mutate, isLoading, error } = useMutation<GetUserResponse>(
    "https://randomuser.me/api/?results=1&nat=us"
  );
  return { mutate, isLoading, error };
};
