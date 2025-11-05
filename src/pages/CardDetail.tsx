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
  const [showingFront, setShowingFront] = useState(true);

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
          {/* Show flip button for double-sided cards */}
          {card.is_double_sided && (
            <button
              onClick={() => setShowingFront(!showingFront)}
              className="mb-4 w-full bg-rust text-white py-2 px-4 rounded-lg hover:opacity-80 transition-opacity font-semibold"
            >
              {showingFront ? 'Show Back Face ↻' : 'Show Front Face ↻'}
            </button>
          )}

          {/* Display current face image */}
          {showingFront ? (
            card.image_url ? (
              <img
                src={card.image_url}
                alt={card.name}
                className="w-full h-auto rounded-lg shadow-xl"
              />
            ) : (
              <div className="w-full aspect-[3/4] bg-gray-200 rounded-lg flex items-center justify-center">
                <span className="text-gray-500">No image available</span>
              </div>
            )
          ) : (
            card.back_image_url ? (
              <img
                src={card.back_image_url}
                alt={card.back_name || 'Back face'}
                className="w-full h-auto rounded-lg shadow-xl"
              />
            ) : (
              <div className="w-full aspect-[3/4] bg-gray-200 rounded-lg flex items-center justify-center">
                <span className="text-gray-500">No back image available</span>
              </div>
            )
          )}
        </div>

        {/* Card Details */}
        <div className="md:w-2/3">
          <h1 className="text-4xl font-bold mb-4">
            {showingFront ? card.name : (card.back_name || card.name)}
          </h1>

          {card.is_double_sided && (
            <div className="mb-4 text-sm text-gray-600">
              {showingFront ? 'Front Face' : 'Back Face'} • Double-Sided Card
            </div>
          )}

          <div className="space-y-4 bg-white p-6 rounded-lg shadow-md">
            <div>
              <span className="font-semibold text-lg">Type:</span>
              <p className="text-gray-700">
                {showingFront ? card.card_type : (card.back_card_type || card.card_type)}
              </p>
            </div>

            <div>
              <span className="font-semibold text-lg">Rarity:</span>
              <p className="text-gray-700 capitalize">{card.rarity}</p>
            </div>

            <div>
              <span className="font-semibold text-lg">Set:</span>
              <p className="text-gray-700">{card.mtg_set}</p>
            </div>

            {(showingFront ? card.color_identity : card.back_color_identity) && (
              <div>
                <span className="font-semibold text-lg">Color Identity:</span>
                <p className="text-gray-700">
                  {showingFront ? card.color_identity : (card.back_color_identity || card.color_identity)}
                </p>
              </div>
            )}

            {(showingFront ? card.text : card.back_text) && (
              <div>
                <span className="font-semibold text-lg">Card Text:</span>
                <p className="text-gray-700 mt-2 whitespace-pre-line">
                  {showingFront ? card.text : card.back_text}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CardDetail;
