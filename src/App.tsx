import { sdk } from "@farcaster/miniapp-sdk";
import { useEffect, useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // important, never remove this sdk init
    sdk.actions.ready();
  }, []);

  const incrementCount = () => {
    setCount((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-black text-green-400 flex flex-col items-center justify-center p-4 font-mono relative overflow-hidden">
      {/* Matrix-style background pattern */}
      <div className="fixed inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-green-900/20 via-transparent to-green-900/20" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(90deg, rgba(0, 255, 0, 0.1) 1px, transparent 1px),
              linear-gradient(rgba(0, 255, 0, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: "20px 20px",
          }}
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center space-y-12">
        {/* Counter display */}
        <div className="space-y-6">
          <div className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-wider text-green-300 drop-shadow-2xl">
            <span className="animate-pulse">{count.toLocaleString()}</span>
          </div>
          <div className="text-lg md:text-xl text-green-500 uppercase tracking-widest opacity-80">System Counter</div>
        </div>

        {/* Increment button */}
        <button
          type="button"
          onClick={incrementCount}
          className="group relative px-8 py-4 text-lg md:text-xl font-bold uppercase tracking-wider
                   bg-gradient-to-r from-green-800 to-green-700
                   border-2 border-green-400
                   text-green-100
                   hover:from-green-700 hover:to-green-600
                   hover:border-green-300 hover:text-white
                   active:scale-95
                   transition-all duration-200
                   shadow-lg hover:shadow-green-400/25
                   backdrop-blur-sm"
          style={{
            clipPath: "polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%)",
          }}
        >
          <span className="relative z-10">Increase</span>
          <div className="absolute inset-0 bg-green-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
        </button>

        {/* Decorative elements */}
        <div className="flex items-center justify-center space-x-4 text-green-600 text-sm">
          <div className="w-8 h-px bg-green-600" />
          <span className="uppercase tracking-widest">Neural Interface Active</span>
          <div className="w-8 h-px bg-green-600" />
        </div>
      </div>

      {/* Corner decorations */}
      <div className="fixed top-4 left-4 text-green-600 text-xs">
        <div className="space-y-1">
          <div>[SYSTEM ONLINE]</div>
          <div>COUNT: {count}</div>
        </div>
      </div>

      <div className="fixed bottom-4 right-4 text-green-600 text-xs">
        <div className="text-right space-y-1">
          <div>STATUS: OPERATIONAL</div>
          <div>[MATRIX v2.1]</div>
        </div>
      </div>
    </div>
  );
}

export default App;
