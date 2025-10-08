const API_URL = 'http://localhost:8000/api/cards';

export interface Card {
  id: number;
  name: string;
  color_identity: string;
  card_type: string;
  rarity: string;
  mtg_set: string;
  text: string | null;
  image_url: string | null;
}

export const cardService = {
  async getCards(): Promise<Card[]> {
    const response = await fetch(`${API_URL}/card-list`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch cards');
    }

    return response.json();
  },

  async getCard(id: number): Promise<Card> {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch card');
    }

    return response.json();
  },
};
