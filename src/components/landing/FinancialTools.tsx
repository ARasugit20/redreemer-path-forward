import { Wallet, Shield, TrendingDown, Target, BookOpen, Activity } from 'lucide-react';

const tools = [
  { icon: Wallet, color: 'text-primary', title: 'Budget Tracker', body: 'Your first paycheck, managed right' },
  { icon: Shield, color: 'text-accent', title: 'Emergency Fund', body: 'Even $10 a week builds a safety net' },
  { icon: TrendingDown, color: 'text-secondary', title: 'Debt Payoff', body: 'Court fines to medical bills, one clear plan' },
  { icon: Target, color: 'text-primary', title: 'Savings Goals', body: 'Your first apartment deposit, planned' },
  { icon: BookOpen, color: 'text-purple-400', title: 'Financial Literacy', body: '6 modules that could change everything' },
  { icon: Activity, color: 'text-destructive', title: 'Risk Score', body: 'Know your financial health, own your future' },
];

export default function FinancialTools() {
  return (
    <section className="py-28 px-6">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <p className="text-primary text-xs font-semibold tracking-[0.15em] uppercase mb-3">Financial Tools</p>
        <h2 className="font-heading font-bold text-4xl md:text-5xl text-foreground mb-4">Built for real life.</h2>
        <p className="text-muted-foreground text-lg">Not for people who already have money.</p>
      </div>
      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {tools.map((t) => (
          <div key={t.title} className="glass-card flex flex-col items-start">
            <t.icon className={`w-8 h-8 ${t.color} mb-4`} />
            <h3 className="font-heading font-bold text-lg text-foreground mb-1">{t.title}</h3>
            <p className="text-muted-foreground text-sm">{t.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
