interface HomeProps {
  onGetStarted: () => void;
}

export default function Home({ onGetStarted }: HomeProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-100px)] p-8 text-center">
      <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-english_violet to-lapis_lazuli bg-clip-text text-transparent">
        Good Cards
      </h1>

      <p className="text-2xl text-black mb-8 max-w-2xl">
        Create, share, and collect amazing cards
      </p>

      <button onClick={onGetStarted} className="btn-cta">
        Get Started
      </button>

      <div className="mt-16 grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-8 max-w-4xl w-full">
        <div className="feature-card">
          <h3 className="text-rust text-xl font-semibold mb-2">Create</h3>
          <p className="text-wheat">Design your own unique cards</p>
        </div>

        <div className="feature-card">
          <h3 className="text-rust text-xl font-semibold mb-2">Share</h3>
          <p className="text-wheat">Share cards with friends and family</p>
        </div>

        <div className="feature-card">
          <h3 className="text-rust text-xl font-semibold mb-2">Collect</h3>
          <p className="text-wheat">Build your card collection</p>
        </div>
      </div>
    </div>
  );
}
