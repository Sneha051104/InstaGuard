// src/api/base44Client.js

const API_URL =
  "https://app.base44.com/api/apps/69039201fd555715dd3bf542/entities/ProfileAnalysis";

const API_HEADERS = {
  "api_key": "b53261c8eca5427493d7a7bba8c27f99",
  "Content-Type": "application/json",
};

export const base44 = {
  // Fetch all entities
  async getProfileAnalyses() {
    const response = await fetch(API_URL, { headers: API_HEADERS });
    if (!response.ok) {
      throw new Error("Failed to fetch profile analysis data");
    }
    return await response.json();
  },

  // Update a specific entity by ID
  async updateProfileAnalysis(entityId, updateData) {
    const response = await fetch(`${API_URL}/${entityId}`, {
      method: "PUT",
      headers: API_HEADERS,
      body: JSON.stringify(updateData),
    });
    if (!response.ok) {
      throw new Error("Failed to update profile analysis");
    }
    return await response.json();
  },
};
