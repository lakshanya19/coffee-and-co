import { Award, Flame, Compass, Sparkles } from 'lucide-react';

const PILLARS = [
  {
    icon: Flame,
    number: '01',
    accent: '#B45E26',
    title: '72-Hour Roast Dispatch',
    description:
      'We never warehouse roasted coffee. Every order is roasted to schedule in copper drums and sealed within 12 hours.',
  },
  {
    icon: Compass,
    number: '02',
    accent: '#DF6C6C',
    title: 'Single-Estate Beans',
    description:
      'Direct partnerships with family-owned micro-lots above 1,700 meters in Colombia, Ethiopia, and Guatemala.',
  },
  {
    icon: Award,
    number: '03',
    accent: '#9AA818',
    title: 'Master Roaster Craft',
    description:
      'Each batch is cupped blind by Q-Graders to verify sweetness, clean acidity, and velvet crema structure.',
  },
  {
    icon: Sparkles,
    number: '04',
    accent: '#E5931A',
    title: 'Vibrant Sensory Bar',
    description:
      'From our newly launched whipped frappes to 9-bar espresso, our bar blends bold flavor pops with precision craft.',
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="relative bg-[#F3ECE1] py-24 text-[#2B1810] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mb-14 max-w-2xl">
          <span className="inline-block rounded-full bg-[#1B4D2E] px-4 py-1.5 font-mono text-[11px] font-semibold tracking-[0.2em] text-white uppercase">
            05 / Why Choose Us
          </span>
          <h2 className="font-anton mt-4 text-5xl leading-[0.95] text-[#2B1810] uppercase sm:text-6xl">
            Obsessive Standards,{' '}
            <span className="text-[#B45E26]">Vibrant Taste.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.number}
                className="group flex flex-col justify-between rounded-3xl bg-white p-7 shadow-[0_12px_36px_rgba(43,24,16,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_48px_rgba(43,24,16,0.12)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      style={{ backgroundColor: pillar.accent }}
                      className="flex h-12 w-12 items-center justify-center rounded-full text-white shadow-md"
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-anton text-2xl text-[#2B1810]/20">
                      {pillar.number}
                    </span>
                  </div>

                  <h3 className="font-anton mt-6 text-2xl text-[#2B1810] uppercase">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C4336]">
                    {pillar.description}
                  </p>
                </div>

                <div
                  style={{ backgroundColor: pillar.accent }}
                  className="mt-7 h-1 w-12 rounded-full transition-all duration-400 group-hover:w-full"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
