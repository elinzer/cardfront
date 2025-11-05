import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { cardService, type Card } from '../services/cardService';

interface CardsProps {
  onCardClick: (cardId: number, currentPage: number) => void;
}

function Cards({ onCardClick }: CardsProps) {
  const [cards, setCards] = useState<Card[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const cardsPerPage = 30;

  // Get current page from URL or default to 1
  const currentPage = parseInt(searchParams.get('page') || '1', 10);

  useEffect(() => {
    const fetchCards = async () => {
      try {
        setLoading(true);
        const data = await cardService.getCards();
        setCards(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load cards');
      } finally {
        setLoading(false);
      }
    };

    fetchCards();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-xl">Loading cards...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-xl text-red-500">Error: {error}</div>
      </div>
    );
  }

  // Calculate pagination
  const totalPages = Math.ceil(cards.length / cardsPerPage);
  const indexOfLastCard = currentPage * cardsPerPage;
  const indexOfFirstCard = indexOfLastCard - cardsPerPage;
  const currentCards = cards.slice(indexOfFirstCard, indexOfLastCard);

  const goToPage = (pageNumber: number) => {
    setSearchParams({ page: pageNumber.toString() });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      goToPage(currentPage + 1);
    }
  };

  const goToPreviousPage = () => {
    if (currentPage > 1) {
      goToPage(currentPage - 1);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Card Collection</h1>

      {cards.length === 0 ? (
        <div className="text-center text-gray-500">No cards found</div>
      ) : (
        <>
          <div className="mb-4 text-gray-600">
            Showing {indexOfFirstCard + 1}-{Math.min(indexOfLastCard, cards.length)} of {cards.length} cards
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {currentCards.map((card) => (
              <div
                key={card.id}
                onClick={() => onCardClick(card.id, currentPage)}
                className="cursor-pointer transition-transform duration-200 hover:scale-110 hover:z-10"
              >
                {card.image_url ? (
                  <img
                    src={card.image_url}
                    alt={card.name}
                    className="w-full h-auto rounded-lg shadow-md hover:shadow-xl"
                  />
                ) : (
                  <div className="w-full aspect-[3/4] bg-gray-200 rounded-lg flex items-center justify-center">
                    <span className="text-gray-500">{card.name}</span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-4 mt-8">
              <button
                onClick={goToPreviousPage}
                disabled={currentPage === 1}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-blue-600 transition-colors"
              >
                Previous
              </button>

              <div className="flex items-center gap-2">
                <span className="text-gray-600">
                  Page {currentPage} of {totalPages}
                </span>
              </div>

              <button
                onClick={goToNextPage}
                disabled={currentPage === totalPages}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-blue-600 transition-colors"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Cards;
