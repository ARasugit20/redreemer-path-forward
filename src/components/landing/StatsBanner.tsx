import { useEffect, useRef, useState } from 'react';
import { Users, MessageSquare, DollarSign, Clock } from 'lucide-react';

const stats = [
  { icon: Users, value: 47, label: 'People Helped', suffix: '' },
  { icon: MessageSquare, value: 1284, label: 'Messages Sent', suffix: '' },
  { icon: DollarSign, value: 0, label: 'Cost to Users', suffix: '' },
  { icon: Clock, value: 0, label: 'AI Availability', display: '24/7' },
];

function useCountUp(target: number, inView: boolean) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (target === 0) { setVal(0); return; }
    let start = 0;
    const dur = 1500;
    const step = Math.ceil(target / (dur / 16));
    const id = setInterval(() => {
      start += step;
      if (start >= target) { setVal(target); clearInterval(id); }
      else setVal(start);
    }, 16);
    return () => clearInterval(id);
  }, [inView, target]);
  return val;
}

export default function StatsBanner() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className="w-full border-y border-border bg-foreground/[0.02] py-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s, i) => {
          const count = useCountUp(s.value, inView);
          return (
            <div key={i} className="text-center">
              <s.icon className="w-5 h-5 text-primary mx-auto mb-2" />
              <div className="font-mono text-4xl md:text-5xl text-primary font-medium">
                {s.display ?? (s.value === 0 ? '$0' : count.toLocaleString())}
              </div>
              <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
