"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchRestaurants } from "@/lib/eat-club";

export const restaurantsQueryKey = ["restaurants"] as const;

export function useRestaurantsQuery() {
  return useQuery({
    queryKey: restaurantsQueryKey,
    queryFn: ({ signal }) => fetchRestaurants(signal),
  });
}
