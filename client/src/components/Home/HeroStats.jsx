import { heroStats } from "../../utils/heroData";

const HeroStats = () => {
  return (
    <div className="grid grid-cols-3 gap-5 mt-12">
      {heroStats.map((item) => (
        <div
          key={item.id}
          className="rounded-2xl bg-white/80 backdrop-blur-md border border-slate-200/60 p-6 text-center shadow-md hover:scale-105 transition duration-300"
        >
          <h2 className="text-3xl font-extrabold text-slate-900">
            {item.number}
          </h2>

          <p className="text-slate-600 mt-2 text-sm font-medium">
            {item.title}
          </p>
        </div>
      ))}
    </div>
  );
};

export default HeroStats;