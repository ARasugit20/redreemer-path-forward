import { useState } from 'react';
import { Users, BarChart2, Wallet, LogOut, Search, UserPlus, AlertTriangle, MessageSquare, Phone, Download, ChevronRight } from 'lucide-react';
import WellnessView from '@/components/dashboard/WellnessView';
import { useNavigate } from 'react-router-dom';

// Mock data
const MOCK_CLIENTS = [
  { id: '1', name: 'Marcus', user_type: 'homeless', current_step: 4, financial_health_score: 52, last_active: new Date().toISOString(), city: 'Phoenix, AZ', phone_number: '+15550000001', conversations: [
    { role: 'user', content: 'help', created_at: new Date(Date.now() - 86400000 * 3).toISOString() },
    { role: 'assistant', content: "Hey, I'm here to help. Do you have a safe place to sleep tonight?", created_at: new Date(Date.now() - 86400000 * 3 + 30000).toISOString() },
    { role: 'user', content: 'no im on the street in phoenix', created_at: new Date(Date.now() - 86400000 * 3 + 120000).toISOString() },
    { role: 'assistant', content: 'Found 2 shelters open now: Human Services Campus, 204 S 12th Ave. St. Vincent de Paul, 420 W Watkins St.', created_at: new Date(Date.now() - 86400000 * 3 + 180000).toISOString() },
    { role: 'user', content: 'i got my id today', created_at: new Date(Date.now() - 86400000).toISOString() },
    { role: 'assistant', content: "That's huge! Your ID unlocks everything — bank accounts, benefits, employment. You're on Step 4 now. Let's talk about stable housing options.", created_at: new Date(Date.now() - 86400000 + 30000).toISOString() },
  ], stepLogs: [
    { step_number: 1, completed_at: new Date(Date.now() - 86400000 * 21).toISOString(), notes: 'Connected to Redreemer' },
    { step_number: 2, completed_at: new Date(Date.now() - 86400000 * 14).toISOString(), notes: 'Found shelter at Human Services Campus' },
    { step_number: 3, completed_at: new Date(Date.now() - 86400000 * 7).toISOString(), notes: 'Enrolled in SNAP benefits' },
  ] },
  { id: '2', name: 'James', user_type: 'reentry', current_step: 3, financial_health_score: 38, last_active: new Date(Date.now() - 86400000).toISOString(), city: 'Phoenix, AZ', phone_number: '+15550000002', conversations: [
    { role: 'user', content: 'just got out yesterday', created_at: new Date(Date.now() - 86400000 * 7).toISOString() },
    { role: 'assistant', content: "Welcome. The first 90 days are critical. Do you have your parole check-in address?", created_at: new Date(Date.now() - 86400000 * 7 + 30000).toISOString() },
  ], stepLogs: [
    { step_number: 1, completed_at: new Date(Date.now() - 86400000 * 7).toISOString(), notes: 'Connected' },
    { step_number: 2, completed_at: new Date(Date.now() - 86400000 * 3).toISOString(), notes: 'Found shelter' },
  ] },
  { id: '3', name: 'Darnell', user_type: 'both', current_step: 2, financial_health_score: 21, last_active: new Date(Date.now() - 86400000 * 6).toISOString(), city: 'Phoenix, AZ', phone_number: '+15550000003', conversations: [], stepLogs: [
    { step_number: 1, completed_at: new Date(Date.now() - 86400000 * 14).toISOString(), notes: 'Connected' },
  ] },
  { id: '4', name: 'Alex', user_type: 'both', current_step: 3, financial_health_score: 45, last_active: new Date(Date.now() - 86400000 * 2).toISOString(), city: 'Phoenix, AZ', phone_number: '+15550000099', conversations: [], stepLogs: [] },
];

const typeColors: Record<string, string> = {
  homeless: 'bg-primary',
  reentry: 'bg-secondary',
  both: 'bg-purple-500',
};

const typeLabels: Record<string, string> = {
  homeless: 'Homeless',
  reentry: 'Reentry',
  both: 'Both',
};

function daysAgo(d: string) {
  return Math.floor((Date.now() - new Date(d).getTime()) / 86400000);
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [view, setView] = useState<'clients' | 'analytics' | 'wellness'>('clients');
  const [selectedClient, setSelectedClient] = useState(MOCK_CLIENTS[0]);
  const [search, setSearch] = useState('');

  const filtered = MOCK_CLIENTS.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <aside className="w-[260px] bg-navy-950 border-r border-border flex flex-col shrink-0">
        <div className="h-[3px] bg-gradient-to-r from-primary via-primary to-transparent" />
        <div className="flex items-center gap-2 px-5 py-5">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center font-heading font-bold text-primary-foreground text-lg">R</div>
          <span className="font-heading font-bold text-foreground">Redreemer</span>
        </div>
        <nav className="flex-1 px-3 space-y-1">
          {[
            { id: 'clients' as const, icon: Users, label: 'Clients' },
            { id: 'analytics' as const, icon: BarChart2, label: 'Analytics' },
            { id: 'wellness' as const, icon: Wallet, label: 'Financial Wellness' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                view === item.id
                  ? 'bg-primary/10 text-primary border-l-[3px] border-primary'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-bold">CW</div>
            <div className="flex-1 min-w-0">
              <div className="text-xs text-foreground font-medium truncate">caseworker@org.com</div>
            </div>
            <button onClick={() => navigate('/')} className="text-muted-foreground hover:text-foreground">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <header className="h-16 border-b border-border flex items-center px-6 shrink-0">
          <h1 className="font-heading font-bold text-foreground text-lg">
            {view === 'clients' ? 'Clients' : view === 'analytics' ? 'Analytics' : 'Financial Wellness'}
          </h1>
        </header>

        {view === 'clients' ? (
          <div className="flex-1 flex overflow-hidden">
            {/* Client list */}
            <div className="w-[280px] border-r border-border flex flex-col shrink-0 overflow-hidden">
              <div className="p-3 space-y-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search clients..."
                    className="w-full pl-9 pr-3 py-2 rounded-lg bg-muted border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
                <button className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium">
                  <UserPlus className="w-4 h-4" /> Add Client
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-3 pb-3 space-y-1">
                {filtered.map((c) => {
                  const inactive = daysAgo(c.last_active) >= 5;
                  return (
                    <button
                      key={c.id}
                      onClick={() => setSelectedClient(c)}
                      className={`w-full text-left p-3 rounded-lg transition-all group ${
                        selectedClient?.id === c.id ? 'bg-muted border-l-[3px] border-primary' : 'hover:bg-muted/50 border-l-[3px] border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div className={`w-9 h-9 rounded-full ${typeColors[c.user_type] || 'bg-primary'} flex items-center justify-center font-heading font-bold text-foreground text-sm`}>
                          {c.name[0]}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-foreground truncate">{c.name}</span>
                            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-muted text-muted-foreground">{typeLabels[c.user_type]}</span>
                          </div>
                          <div className="h-1.5 rounded bg-muted mt-1.5">
                            <div className="h-full bg-primary rounded transition-all" style={{ width: `${(c.current_step / 8) * 100}%` }} />
                          </div>
                          <div className="flex items-center justify-between mt-1">
                            <span className="text-[10px] text-muted-foreground">Step {c.current_step}/8</span>
                            {inactive && (
                              <span className="flex items-center gap-1 text-[10px] text-destructive">
                                <AlertTriangle className="w-3 h-3" /> Inactive {daysAgo(c.last_active)}d
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Client detail */}
            <div className="flex-1 overflow-y-auto p-6">
              {selectedClient ? (
                <ClientDetailView client={selectedClient} />
              ) : (
                <div className="flex items-center justify-center h-full text-muted-foreground">Select a client</div>
              )}
            </div>
          </div>
        ) : view === 'analytics' ? (
          <div className="flex-1 overflow-y-auto p-6">
            <AnalyticsView />
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-6">
            <WellnessView />
          </div>
        )}
      </div>
    </div>
  );
}

function ClientDetailView({ client }: { client: typeof MOCK_CLIENTS[0] }) {
  const typeInfo = { homeless: { label: 'Homeless', cls: 'bg-primary/20 text-primary border-primary/30' }, reentry: { label: 'Reentry', cls: 'bg-secondary/20 text-secondary border-secondary/30' }, both: { label: 'Both', cls: 'bg-purple-500/20 text-purple-400 border-purple-500/30' } };
  const info = typeInfo[client.user_type as keyof typeof typeInfo] || typeInfo.homeless;
  const lastActive = client.last_active ? new Date(client.last_active).toLocaleDateString() : 'Never';

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <h2 className="font-heading font-bold text-xl text-foreground">{client.name}</h2>
          <div className="flex items-center gap-2 mt-1">
            <span className={`text-xs px-2 py-1 rounded-full border font-medium ${info.cls}`}>{info.label}</span>
            <span className="text-muted-foreground text-xs">Last active: {lastActive}</span>
            {client.city && <span className="text-muted-foreground text-xs">{client.city}</span>}
          </div>
        </div>
        <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg glass text-xs text-foreground hover:bg-foreground/10 transition-colors">
          <Download className="w-3.5 h-3.5" /> Export
        </button>
      </div>

      {/* Health Score */}
      <div className="glass-card !p-5">
        <h3 className="font-heading font-semibold text-sm text-foreground mb-3">Financial Health Score</h3>
        <div className="flex items-center gap-4">
          <div className="relative w-16 h-16">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="15.9" fill="none" strokeWidth="2.5" className="stroke-muted" />
              <circle cx="18" cy="18" r="15.9" fill="none" strokeWidth="2.5" strokeDasharray={`${client.financial_health_score} ${100 - client.financial_health_score}`} className="stroke-primary" strokeLinecap="round" />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center font-mono text-primary font-bold">{client.financial_health_score}</span>
          </div>
          <div className="text-sm text-muted-foreground">
            {client.financial_health_score < 30 ? 'Critical — needs immediate support' : client.financial_health_score < 60 ? 'Building — steady progress' : 'Strong — on track to independence'}
          </div>
        </div>
      </div>

      {/* Step Progress */}
      <div className="glass-card !p-5">
        <h3 className="font-heading font-semibold text-sm text-foreground mb-3">Step Progress</h3>
        <div className="flex items-center gap-1">
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} className="flex items-center flex-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${i < client.current_step ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                {i + 1}
              </div>
              {i < 7 && <div className={`flex-1 h-0.5 ${i < client.current_step - 1 ? 'bg-primary' : 'bg-muted'}`} />}
            </div>
          ))}
        </div>
        {client.stepLogs.length > 0 && (
          <div className="mt-4 space-y-2">
            {client.stepLogs.map((log, i) => (
              <div key={i} className="flex items-center gap-2 text-xs">
                <ChevronRight className="w-3 h-3 text-primary" />
                <span className="text-foreground">Step {log.step_number}</span>
                <span className="text-muted-foreground">— {log.notes}</span>
                <span className="text-muted-foreground ml-auto">{new Date(log.completed_at).toLocaleDateString()}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Conversations */}
      <div className="glass-card !p-5">
        <h3 className="font-heading font-semibold text-sm text-foreground mb-3">Recent Conversations</h3>
        {client.conversations.length === 0 ? (
          <p className="text-muted-foreground text-sm">No conversations yet.</p>
        ) : (
          <div className="space-y-3 max-h-[400px] overflow-y-auto">
            {client.conversations.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${msg.role === 'user' ? 'bg-primary text-primary-foreground rounded-tr-md' : 'glass text-foreground rounded-tl-md'}`}>
                  {msg.content}
                  <div className={`text-[10px] mt-1 ${msg.role === 'user' ? 'text-primary-foreground/60' : 'text-muted-foreground'}`}>
                    {new Date(msg.created_at).toLocaleString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Message Composer */}
      <div className="glass-card !p-5">
        <h3 className="font-heading font-semibold text-sm text-foreground mb-3">Send Message</h3>
        <div className="flex gap-2">
          <input placeholder="Type a message to send via SMS..." className="flex-1 px-4 py-2.5 rounded-lg bg-muted border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary" />
          <button className="px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium flex items-center gap-2">
            <Phone className="w-4 h-4" /> Send
          </button>
        </div>
      </div>
    </div>
  );
}

function AnalyticsView() {
  const stats = [
    { label: 'Total Clients', value: '4', icon: Users },
    { label: 'Messages Sent', value: '1,284', icon: MessageSquare },
    { label: 'Steps Completed', value: '8', icon: ChevronRight },
    { label: 'Avg Health Score', value: '39', icon: BarChart2 },
  ];

  return (
    <div className="max-w-4xl space-y-6">
      <h2 className="font-heading font-bold text-xl text-foreground">Analytics Overview</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="glass-card !p-5 text-center">
            <s.icon className="w-5 h-5 text-primary mx-auto mb-2" />
            <div className="font-mono text-2xl text-primary font-bold">{s.value}</div>
            <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
          </div>
        ))}
      </div>
      <div className="glass-card !p-5">
        <h3 className="font-heading font-semibold text-sm text-foreground mb-4">Steps Funnel</h3>
        <div className="space-y-2">
          {[
            { step: 1, count: 4 }, { step: 2, count: 3 }, { step: 3, count: 2 },
            { step: 4, count: 1 }, { step: 5, count: 0 }, { step: 6, count: 0 },
            { step: 7, count: 0 }, { step: 8, count: 0 },
          ].map((s) => (
            <div key={s.step} className="flex items-center gap-3">
              <span className="text-xs text-muted-foreground w-12">Step {s.step}</span>
              <div className="flex-1 h-4 bg-muted rounded">
                <div className="h-full bg-primary rounded transition-all" style={{ width: `${(s.count / 4) * 100}%` }} />
              </div>
              <span className="text-xs font-mono text-foreground w-6 text-right">{s.count}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="glass-card !p-5">
          <h3 className="font-heading font-semibold text-sm text-foreground mb-3">User Types</h3>
          <div className="space-y-2">
            {[{ type: 'Homeless', count: 1, color: 'bg-primary' }, { type: 'Reentry', count: 1, color: 'bg-secondary' }, { type: 'Both', count: 2, color: 'bg-purple-500' }].map((t) => (
              <div key={t.type} className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${t.color}`} />
                <span className="text-sm text-foreground flex-1">{t.type}</span>
                <span className="font-mono text-sm text-muted-foreground">{t.count}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="glass-card !p-5">
          <h3 className="font-heading font-semibold text-sm text-foreground mb-3">Activity</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-sm"><span className="text-foreground">Active this week</span><span className="text-accent font-mono">3</span></div>
            <div className="flex justify-between text-sm"><span className="text-foreground">Inactive 5+ days</span><span className="text-destructive font-mono">1</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function WellnessView() {
  const tools = [
    { icon: Wallet, title: 'Budget Tracker', desc: 'Manage your first paycheck wisely' },
    { icon: BarChart2, title: 'Net Worth', desc: 'Track assets and liabilities' },
    { icon: Users, title: 'Emergency Fund', desc: 'Build your safety net' },
  ];

  return (
    <div className="max-w-4xl space-y-6">
      <h2 className="font-heading font-bold text-xl text-foreground">Financial Wellness Tools</h2>
      <div className="grid sm:grid-cols-3 gap-4">
        {tools.map((t) => (
          <div key={t.title} className="glass-card !p-5 text-center">
            <t.icon className="w-8 h-8 text-primary mx-auto mb-3" />
            <h3 className="font-heading font-bold text-foreground mb-1">{t.title}</h3>
            <p className="text-xs text-muted-foreground">{t.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
