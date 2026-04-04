import { useState } from 'react';
import { Wallet, BarChart2, Shield, TrendingDown, Target, BookOpen, Activity, DollarSign, Plus, Trash2 } from 'lucide-react';

const TABS = [
  { id: 'budget', label: 'Budget', icon: Wallet },
  { id: 'networth', label: 'Net Worth', icon: BarChart2 },
  { id: 'emergency', label: 'Emergency Fund', icon: Shield },
  { id: 'debt', label: 'Debt Payoff', icon: TrendingDown },
  { id: 'goals', label: 'Savings Goals', icon: Target },
  { id: 'risk', label: 'Risk Score', icon: Activity },
  { id: 'learn', label: 'Learn', icon: BookOpen },
] as const;

type TabId = typeof TABS[number]['id'];

export default function WellnessView() {
  const [activeTab, setActiveTab] = useState<TabId>('budget');

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <h2 className="font-heading font-bold text-xl text-foreground">Financial Wellness</h2>
        <p className="text-sm text-muted-foreground mt-1">Tools to build financial stability — one step at a time.</p>
      </div>

      {/* Tab nav */}
      <div className="flex gap-1 overflow-x-auto pb-1">
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
              activeTab === tab.id
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      {activeTab === 'budget' && <BudgetTracker />}
      {activeTab === 'networth' && <NetWorthView />}
      {activeTab === 'emergency' && <EmergencyFundView />}
      {activeTab === 'debt' && <DebtPayoffView />}
      {activeTab === 'goals' && <SavingsGoalsView />}
      {activeTab === 'risk' && <RiskScoreView />}
      {activeTab === 'learn' && <FinancialLiteracyView />}
    </div>
  );
}

/* ── Budget Tracker ── */
function BudgetTracker() {
  const [income, setIncome] = useState(400);
  const categories = [
    { name: 'Housing/Shelter', amount: 200, color: 'bg-primary' },
    { name: 'Food', amount: 100, color: 'bg-secondary' },
    { name: 'Transport', amount: 50, color: 'bg-accent' },
    { name: 'Savings', amount: 50, color: 'bg-emerald-500' },
  ];
  const totalSpent = categories.reduce((s, c) => s + c.amount, 0);
  const remaining = income - totalSpent;

  return (
    <div className="space-y-4">
      <div className="glass-card !p-5">
        <h3 className="font-heading font-semibold text-sm text-foreground mb-3">Monthly Income</h3>
        <div className="flex items-center gap-3">
          <DollarSign className="w-5 h-5 text-primary" />
          <input
            type="number"
            value={income}
            onChange={e => setIncome(Number(e.target.value))}
            className="w-32 px-3 py-2 rounded-lg bg-muted border border-border text-foreground font-mono text-sm focus:outline-none focus:ring-1 focus:ring-primary"
          />
          <span className="text-sm text-muted-foreground">per month</span>
        </div>
      </div>
      <div className="glass-card !p-5">
        <h3 className="font-heading font-semibold text-sm text-foreground mb-4">Budget Breakdown</h3>
        <div className="space-y-3">
          {categories.map(c => (
            <div key={c.name} className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-foreground">{c.name}</span>
                <span className="font-mono text-muted-foreground">${c.amount}</span>
              </div>
              <div className="h-2 bg-muted rounded-full">
                <div className={`h-full ${c.color} rounded-full`} style={{ width: `${(c.amount / income) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-border flex justify-between text-sm">
          <span className="text-foreground font-medium">Remaining</span>
          <span className={`font-mono font-bold ${remaining >= 0 ? 'text-emerald-400' : 'text-destructive'}`}>${remaining}</span>
        </div>
      </div>
    </div>
  );
}

/* ── Net Worth ── */
function NetWorthView() {
  const assets = [
    { name: 'Cash / Savings', value: 50 },
    { name: 'Personal Items', value: 20 },
  ];
  const liabilities = [
    { name: 'Court Fines', value: 200 },
    { name: 'Medical Bills', value: 150 },
  ];
  const totalAssets = assets.reduce((s, a) => s + a.value, 0);
  const totalLiabilities = liabilities.reduce((s, l) => s + l.value, 0);
  const netWorth = totalAssets - totalLiabilities;

  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div className="glass-card !p-5">
        <h3 className="font-heading font-semibold text-sm text-foreground mb-3">Assets</h3>
        {assets.map(a => (
          <div key={a.name} className="flex justify-between text-sm py-1.5">
            <span className="text-foreground">{a.name}</span>
            <span className="font-mono text-emerald-400">${a.value}</span>
          </div>
        ))}
        <div className="border-t border-border mt-2 pt-2 flex justify-between text-sm font-bold">
          <span className="text-foreground">Total</span>
          <span className="font-mono text-emerald-400">${totalAssets}</span>
        </div>
      </div>
      <div className="glass-card !p-5">
        <h3 className="font-heading font-semibold text-sm text-foreground mb-3">Liabilities</h3>
        {liabilities.map(l => (
          <div key={l.name} className="flex justify-between text-sm py-1.5">
            <span className="text-foreground">{l.name}</span>
            <span className="font-mono text-destructive">${l.value}</span>
          </div>
        ))}
        <div className="border-t border-border mt-2 pt-2 flex justify-between text-sm font-bold">
          <span className="text-foreground">Total</span>
          <span className="font-mono text-destructive">${totalLiabilities}</span>
        </div>
      </div>
      <div className="md:col-span-2 glass-card !p-5 text-center">
        <p className="text-sm text-muted-foreground mb-1">Net Worth</p>
        <p className={`font-mono text-3xl font-bold ${netWorth >= 0 ? 'text-emerald-400' : 'text-destructive'}`}>${netWorth}</p>
        <p className="text-xs text-muted-foreground mt-1">Everyone starts somewhere. This number will grow.</p>
      </div>
    </div>
  );
}

/* ── Emergency Fund ── */
function EmergencyFundView() {
  const saved = 50;
  const goal = 500;
  const pct = Math.round((saved / goal) * 100);

  return (
    <div className="glass-card !p-5 space-y-4">
      <h3 className="font-heading font-semibold text-sm text-foreground">Emergency Fund Progress</h3>
      <div className="flex items-center gap-4">
        <div className="relative w-20 h-20">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
            <circle cx="18" cy="18" r="15.9" fill="none" strokeWidth="2.5" className="stroke-muted" />
            <circle cx="18" cy="18" r="15.9" fill="none" strokeWidth="2.5" strokeDasharray={`${pct} ${100 - pct}`} className="stroke-emerald-500" strokeLinecap="round" />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center font-mono text-emerald-400 font-bold text-sm">{pct}%</span>
        </div>
        <div>
          <p className="font-mono text-2xl text-foreground font-bold">${saved} <span className="text-muted-foreground text-sm font-normal">/ ${goal}</span></p>
          <p className="text-xs text-muted-foreground mt-1">Even $10 a week builds a safety net.</p>
        </div>
      </div>
      <div className="h-3 bg-muted rounded-full">
        <div className="h-full bg-emerald-500 rounded-full transition-all" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

/* ── Debt Payoff ── */
function DebtPayoffView() {
  const debts = [
    { name: 'Court Fines', owed: 200, minPayment: 25 },
    { name: 'Medical Bills', owed: 150, minPayment: 20 },
  ];
  const totalOwed = debts.reduce((s, d) => s + d.owed, 0);

  return (
    <div className="space-y-4">
      <div className="glass-card !p-5">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-heading font-semibold text-sm text-foreground">Debts</h3>
          <span className="font-mono text-destructive text-lg font-bold">${totalOwed} total</span>
        </div>
        <div className="space-y-3">
          {debts.map(d => (
            <div key={d.name} className="glass !p-3 rounded-lg">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-foreground font-medium">{d.name}</span>
                <span className="font-mono text-destructive">${d.owed}</span>
              </div>
              <div className="text-xs text-muted-foreground">Min payment: ${d.minPayment}/mo</div>
            </div>
          ))}
        </div>
      </div>
      <div className="glass-card !p-5">
        <h3 className="font-heading font-semibold text-sm text-foreground mb-2">Strategy: Snowball Method</h3>
        <p className="text-sm text-muted-foreground">Pay minimums on everything, then throw all extra money at the smallest debt first. Once it's gone, roll that payment into the next one.</p>
      </div>
    </div>
  );
}

/* ── Savings Goals ── */
function SavingsGoalsView() {
  const goals = [
    { name: 'First Apartment Deposit', saved: 120, target: 800 },
    { name: 'Work Clothes', saved: 30, target: 100 },
  ];

  return (
    <div className="space-y-4">
      {goals.map(g => {
        const pct = Math.round((g.saved / g.target) * 100);
        return (
          <div key={g.name} className="glass-card !p-5">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-foreground font-medium">{g.name}</span>
              <span className="font-mono text-primary">{pct}%</span>
            </div>
            <div className="h-2.5 bg-muted rounded-full mb-1">
              <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${pct}%` }} />
            </div>
            <div className="text-xs text-muted-foreground font-mono">${g.saved} / ${g.target}</div>
          </div>
        );
      })}
    </div>
  );
}

/* ── Risk Score ── */
function RiskScoreView() {
  const score = 35;
  const factors = [
    { label: 'Income stability', status: 'warning', detail: 'New employment' },
    { label: 'Savings buffer', status: 'danger', detail: 'Below 1 week expenses' },
    { label: 'Debt-to-income', status: 'warning', detail: 'High relative to income' },
    { label: 'Housing security', status: 'good', detail: 'Shelter placement' },
  ];

  const statusColors = { good: 'text-emerald-400', warning: 'text-primary', danger: 'text-destructive' };

  return (
    <div className="space-y-4">
      <div className="glass-card !p-5 text-center">
        <p className="text-sm text-muted-foreground mb-2">Financial Risk Score</p>
        <div className="relative w-24 h-24 mx-auto">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
            <circle cx="18" cy="18" r="15.9" fill="none" strokeWidth="2.5" className="stroke-muted" />
            <circle cx="18" cy="18" r="15.9" fill="none" strokeWidth="2.5" strokeDasharray={`${score} ${100 - score}`} className="stroke-primary" strokeLinecap="round" />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center font-mono text-primary font-bold text-2xl">{score}</span>
        </div>
        <p className="text-xs text-muted-foreground mt-2">Higher is better. You're building.</p>
      </div>
      <div className="glass-card !p-5">
        <h3 className="font-heading font-semibold text-sm text-foreground mb-3">Risk Factors</h3>
        <div className="space-y-2">
          {factors.map(f => (
            <div key={f.label} className="flex items-center justify-between text-sm">
              <span className="text-foreground">{f.label}</span>
              <span className={`font-medium ${statusColors[f.status as keyof typeof statusColors]}`}>{f.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Financial Literacy ── */
function FinancialLiteracyView() {
  const modules = [
    { title: 'Understanding Your Paycheck', lessons: 3, icon: DollarSign },
    { title: 'Banking Basics', lessons: 4, icon: Wallet },
    { title: 'Avoiding Predatory Lenders', lessons: 2, icon: Shield },
    { title: 'Building Credit from Zero', lessons: 3, icon: TrendingDown },
    { title: 'Budgeting for Stability', lessons: 4, icon: BarChart2 },
    { title: 'Planning for Independence', lessons: 3, icon: Target },
  ];

  return (
    <div className="grid sm:grid-cols-2 gap-4">
      {modules.map(m => (
        <div key={m.title} className="glass-card !p-5 flex items-start gap-3 hover:border-primary/30 transition-colors cursor-pointer">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
            <m.icon className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h4 className="font-heading font-semibold text-sm text-foreground">{m.title}</h4>
            <p className="text-xs text-muted-foreground mt-0.5">{m.lessons} lessons</p>
          </div>
        </div>
      ))}
    </div>
  );
}
