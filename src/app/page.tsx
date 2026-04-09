import { InteractiveWallCalendar } from "@/components/InteractiveWallCalendar";

export default function Home() {
  return (
    <main className="min-h-screen py-10 px-4 md:py-20 md:px-8 flex flex-col items-center">
      <div className="w-full max-w-6xl mx-auto mb-10 pl-4 md:pl-0">
        <h1 className="text-4xl md:text-6xl font-display font-medium text-stone-900 tracking-tight mb-3">
          Your Space <span className="text-stone-400 italic font-light">&</span> Time.
        </h1>
        <p className="text-stone-500 font-sans text-lg md:text-xl max-w-xl">
          A premium, interactive wall calendar designed to elevate your daily organization. Click to select ranges and jot down notes.
        </p>
      </div>
      
      <InteractiveWallCalendar />
    </main>
  );
}
