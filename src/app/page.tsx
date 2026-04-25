import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import SendPulse from "@/components/SendPulse";
import PulseFeed from "@/components/PulseFeed";

export default function Home() {
  return (
    <>
      <Header />

      <main className="flex-1 px-4 sm:px-6 lg:px-8 pb-12" id="main-content">
        <div className="max-w-7xl mx-auto">
          {/* Hero */}
          <HeroSection />

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mt-8">
            {/* Send Pulse Panel */}
            <div className="order-1">
              <SendPulse />
            </div>

            {/* Pulse Feed Panel */}
            <div className="order-2">
              <PulseFeed />
            </div>
          </div>

          {/* Footer */}
          <footer className="mt-16 text-center pb-8" id="footer">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="w-8 h-px bg-gradient-to-r from-transparent to-white/10" />
              <div className="w-1.5 h-1.5 rounded-full bg-neon-pink/30" />
              <div className="w-8 h-px bg-gradient-to-l from-transparent to-white/10" />
            </div>
            <p className="text-white/20 text-xs font-medium">
              Built on{" "}
              <a
                href="https://monad.xyz"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/30 hover:text-neon-pink transition-colors"
              >
                Monad
              </a>{" "}
              — The fastest EVM L1
            </p>
          </footer>
        </div>
      </main>
    </>
  );
}
