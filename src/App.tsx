import { useState } from 'react';
import { Play, Heart, Share2, Facebook, Twitter, MessageCircle, Copy } from 'lucide-react';

function App() {
  const [showShareMenu, setShowShareMenu] = useState(false);

  const shareGame = (platform: string) => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent('Play Blood Money - A psychological horror clicker game! How far would you go for money? 🎮💰');
    
    const shareUrls = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      twitter: `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
      reddit: `https://reddit.com/submit?url=${url}&title=${text}`,
    };
    
    if (platform === 'copy') {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    } else {
      window.open(shareUrls[platform as keyof typeof shareUrls], '_blank');
    }
    setShowShareMenu(false);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="bg-gray-900 border-b border-gray-700 py-4">
        <div className="max-w-6xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-pink-500 rounded-lg flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-pink-400">BLOODMONEY!</h1>
          </div>
          <a href="#game" className="text-gray-300 hover:text-pink-400">Play Game</a>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-12">
        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-pink-400 mb-4">
            BLOODMONEY: FREE ONLINE PSYCHOLOGICAL HORROR CLICKER GAME
          </h1>
          <p className="text-2xl text-pink-300 mb-6">HOW FAR WOULD YOU GO FOR MONEY?</p>
          <p className="text-lg text-gray-300 mb-8 max-w-4xl mx-auto">
            Play Blood Money online for free! A psychological horror clicker game where you meet Harvey Harvington. 
            You need $25,000 for a life-saving operation. How are you going to get that money in time? 
            Enter Harvey Harvington, offering money in exchange for clicks. How far would you go for money?
          </p>
          
          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <button className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-lg font-semibold flex items-center space-x-2">
              <Play className="w-5 h-5" />
              <span>Play Blood Money Now - Free Online</span>
            </button>
            
            <div className="relative">
              <button 
                onClick={() => setShowShareMenu(!showShareMenu)}
                className="border-2 border-pink-400 text-pink-400 hover:bg-pink-400 hover:text-white px-6 py-3 rounded-lg font-semibold flex items-center space-x-2"
              >
                <Share2 className="w-5 h-5" />
                <span>Share Game</span>
              </button>
              
              {showShareMenu && (
                <div className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 bg-gray-800 border border-gray-600 rounded-lg p-4 z-50">
                  <div className="grid grid-cols-2 gap-2">
                    <button onClick={() => shareGame('facebook')} className="flex items-center space-x-2 px-3 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg">
                      <Facebook className="w-4 h-4" />
                      <span className="text-sm">Facebook</span>
                    </button>
                    <button onClick={() => shareGame('twitter')} className="flex items-center space-x-2 px-3 py-2 bg-sky-500 hover:bg-sky-600 rounded-lg">
                      <Twitter className="w-4 h-4" />
                      <span className="text-sm">Twitter</span>
                    </button>
                    <button onClick={() => shareGame('reddit')} className="flex items-center space-x-2 px-3 py-2 bg-orange-600 hover:bg-orange-700 rounded-lg">
                      <MessageCircle className="w-4 h-4" />
                      <span className="text-sm">Reddit</span>
                    </button>
                    <button onClick={() => shareGame('copy')} className="flex items-center space-x-2 px-3 py-2 bg-gray-600 hover:bg-gray-700 rounded-lg">
                      <Copy className="w-4 h-4" />
                      <span className="text-sm">Copy Link</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Game iframe */}
        <div className="bg-gray-800 rounded-lg p-4">
          <iframe
            src="https://shroomychrist-studios.itch.io/bloodmoney/embed"
            width="100%"
            height="600"
            frameBorder="0"
            title="Blood Money Game"
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-700 py-8 mt-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-gray-400">© 2025 Blood Money Game. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
