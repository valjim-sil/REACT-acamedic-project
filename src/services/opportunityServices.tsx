import { Opportunities } from "../types/opportunities";

const API_URL = `${import.meta.env.VITE_API_URL}`;

export const createOpportunity = async (opportunity: Opportunities) => {
  const response = await fetch(`${API_URL}/opportunities`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(opportunity),
  });

  if (!response.ok) {
    throw new Error("Error al crear la oportunidad");
  }

  return response.json();
};