import { CreditCard, Home, FileText, Key, Briefcase, Landmark, BarChart2, Award } from 'lucide-react';

const steps = [
  { icon: CreditCard, label: 'Get your ID', sub: 'The key to everything', milestone: false },
  { icon: Home, label: 'Find safe shelter', sub: 'A roof over your head', milestone: true },
  { icon: FileText, label: 'Enroll in benefits', sub: 'Food stamps, Medicaid', milestone: false },
  { icon: Key, label: 'Stable housing', sub: 'Your own address', milestone: true },
  { icon: Briefcase, label: 'Find employment', sub: 'Your first paycheck', milestone: false },
  { icon: Landmark, label: 'Open bank account', sub: 'Financial access', milestone: true },
  { icon: BarChart2, label: 'Build financial plan', sub: 'Budget, save, grow', milestone: false },
  { icon: Award, label: 'Full independence', sub: 'You made it', milestone: true },
];

export default function JourneySection() {
  return (
    <section className="py-28 px-6">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <p className="text-primary text-xs font-semibold tracking-[0.15em] uppercase mb-3">The Journey</p>
        <h2 className="font-heading font-bold text-4xl md:text-5xl text-foreground mb-4">We walk with you, every step.</h2>
        <p className="text-muted-foreground text-lg">From survival to independence.</p>
      </div>
      <div className="max-w-7xl mx-auto overflow-x-auto pb-4">
        <div className="flex items-center gap-0 min-w-[900px] px-4 relative">
          {steps.map((s, i) => {
            const completed = i < 4;
            return (
              <div key={i} className="flex items-center flex-1">
                <div className="flex flex-col items-center text-center w-24">
                  <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${completed ? 'bg-primary text-primary-foreground' : 'border-2 border-border text-muted-foreground'} ${s.milestone && completed ? 'ring-4 ring-primary/30' : ''} ${s.milestone && !completed && i === 7 ? 'ring-4 ring-accent/30' : ''}`}>
                    <s.icon className="w-5 h-5" />
                  </div>
                  <span className={`text-xs font-medium mt-2 ${completed ? 'text-foreground' : 'text-muted-foreground'}`}>{s.label}</span>
                  <span className="text-[10px] text-muted-foreground">{s.sub}</span>
                </div>
                {i < steps.length - 1 && (
                  <div className={`flex-1 h-0.5 ${i < 3 ? 'bg-primary' : 'bg-border'}`} />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
