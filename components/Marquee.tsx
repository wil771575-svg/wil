
import React from 'react';

const Marquee: React.FC = () => {
  const items = [
    "As seen on Highsnobiety",
    "300 GSM Heavyweight Cotton",
    "5-Star Rated by 10k+",
    "Sustainable Manufacturing",
    "Global Express Shipping"
  ];

  return (
    <div className="bg-brand-primary py-5 overflow-hidden border-y border-brand-primary/20">
      <div className="flex whitespace-nowrap animate-marquee">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="flex items-center gap-16 px-8">
            {items.map((item, j) => (
              <React.Fragment key={j}>
                <span className="text-brand-background font-black uppercase text-[11px] tracking-[0.3em]">
                  {item}
                </span>
                <span className="h-1.5 w-1.5 bg-brand-background rounded-full shrink-0" />
              </React.Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
