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
  // Double-sided card fields
  layout: string; // 'normal', 'transform', 'modal_dfc', 'split', 'flip', 'adventure', etc.
  is_double_sided: boolean; // Only true for transform/modal_dfc (actual back face)
  back_name?: string | null;
  back_color_identity?: string | null;
  back_card_type?: string | null;
  back_text?: string | null;
  back_image_url?: string | null;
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
