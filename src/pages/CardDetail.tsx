import { useEffect, useState } from 'react';
import { cardService, type Card } from '../services/cardService';

interface CardDetailProps {
  cardId: number;
  onBack: () => void;
}

function CardDetail({ cardId, onBack }: CardDetailProps) {
  const [card, setCard] = useState<Card | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCard = async () => {
      try {
        setLoading(true);
        const data = await cardService.getCard(cardId);
        setCard(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load card');
      } finally {
        setLoading(false);
      }
    };

    fetchCard();
  }, [cardId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-xl">Loading card...</div>
      </div>
    );
  }

  if (error || !card) {
    return (
      <div className="flex flex-col justify-center items-center min-h-screen">
        <div className="text-xl text-red-500 mb-4">
          {error || 'Card not found'}
        </div>
        <button onClick={onBack} className="btn-secondary">
          Back to Cards
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <button
        onClick={onBack}
        className="mb-6 text-rust hover:opacity-80 flex items-center gap-2 font-semibold"
      >
        ← Back to Cards
      </button>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Card Image */}
        <div className="md:w-1/3">
          {card.image_url ? (
            <img
              src={card.image_url}
              alt={card.name}
              className="w-full h-auto rounded-lg shadow-xl"
            />
          ) : (
            <div className="w-full aspect-[3/4] bg-gray-200 rounded-lg flex items-center justify-center">
              <span className="text-gray-500">No image available</span>
            </div>
          )}
        </div>

        {/* Card Details */}
        <div className="md:w-2/3">
          <h1 className="text-4xl font-bold mb-4">{card.name}</h1>

          <div className="space-y-4 bg-white p-6 rounded-lg shadow-md">
            <div>
              <span className="font-semibold text-lg">Type:</span>
              <p className="text-gray-700">{card.card_type}</p>
            </div>

            <div>
              <span className="font-semibold text-lg">Rarity:</span>
              <p className="text-gray-700 capitalize">{card.rarity}</p>
            </div>

            <div>
              <span className="font-semibold text-lg">Set:</span>
              <p className="text-gray-700">{card.mtg_set}</p>
            </div>

            {card.color_identity && (
              <div>
                <span className="font-semibold text-lg">Color Identity:</span>
                <p className="text-gray-700">{card.color_identity}</p>
              </div>
            )}

            {card.text && (
              <div>
                <span className="font-semibold text-lg">Card Text:</span>
                <p className="text-gray-700 mt-2 whitespace-pre-line">{card.text}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CardDetail;
