import { Phone, ArrowRight, ShieldCheck, Smartphone, Clock, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function HeroSection() {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden dot-grid grain">
      {/* Aurora blobs */}
      <div className="absolute top-20 right-20 w-[600px] h-[600px] rounded-full opacity-100 pointer-events-none" style={{ background: 'rgba(245,158,11,0.15)', filter: 'blur(120px)', animation: 'aurora-1 20s ease-in-out infinite alternate' }} />
      <div className="absolute bottom-20 left-20 w-[600px] h-[600px] rounded-full opacity-100 pointer-events-none" style={{ background: 'rgba(99,102,241,0.15)', filter: 'blur(120px)', animation: 'aurora-2 20s ease-in-out infinite alternate' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16 grid lg:grid-cols-2 gap-16 items-center w-full">
        {/* Left */}
        <div className="max-w-[600px]">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/40 bg-primary/10 text-primary text-xs font-medium mb-8">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            Free for everyone. Always.
          </div>

          <h1 className="font-heading font-extrabold text-5xl md:text-7xl leading-[1.1] mb-6">
            <span className="text-foreground">A second chance</span><br />
            <span className="text-foreground">starts with</span><br />
            <span className="text-gradient-amber">one text.</span>
          </h1>

          <p className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-[480px] mb-8">
            Redreemer meets homeless individuals and returning citizens exactly where they are. No smartphone. No app. No internet required. Just a text message and a path forward.
          </p>

          <div className="flex flex-wrap gap-3 mb-6">
            <button className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-base hover:glow-amber transition-all">
              <Phone className="w-5 h-5" />
              Text +1 (681) 291-1362
            </button>
            <button
              onClick={() => navigate('/dashboard')}
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl glass text-foreground font-medium text-base hover:bg-foreground/10 transition-all"
            >
              Caseworker Login <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-accent" /> Free forever</span>
            <span className="w-px h-3 bg-border" />
            <span className="flex items-center gap-1.5"><Smartphone className="w-3.5 h-3.5" /> Works on any phone</span>
            <span className="w-px h-3 bg-border" />
            <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> 24/7 AI support</span>
          </div>
        </div>

        {/* Right - Phone mockup */}
        <div className="relative hidden lg:flex justify-center">
          <div className="absolute w-[400px] h-[400px] rounded-full pointer-events-none" style={{ background: 'rgba(245,158,11,0.12)', filter: 'blur(80px)' }} />
          <div className="relative w-[340px] rounded-[40px] border-2 border-foreground/10 bg-navy-900 overflow-hidden" style={{ animation: 'float 6s ease-in-out infinite alternate' }}>
            {/* Phone header */}
            <div className="flex items-center justify-center gap-2 py-4 border-b border-border">
              <span className="font-heading font-bold text-foreground text-sm">Redreemer</span>
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span className="text-xs text-accent">Online</span>
            </div>
            {/* Chat */}
            <div className="p-4 space-y-3 min-h-[480px]">
              <div className="glass rounded-2xl rounded-tl-md p-3 text-sm text-foreground/90 max-w-[85%]">
                Hey, I'm here to help. Do you have a safe place to sleep tonight?
              </div>
              <div className="ml-auto bg-primary text-primary-foreground rounded-2xl rounded-tr-md p-3 text-sm max-w-[75%]">
                no im on the street in phoenix
              </div>
              <div className="glass rounded-2xl rounded-tl-md p-3 text-sm text-foreground/90 max-w-[85%]">
                <p className="mb-2">Found 2 shelters open right now:</p>
                <div className="space-y-2 text-xs">
                  <div className="flex items-start gap-1.5"><MapPin className="w-3 h-3 text-primary mt-0.5 shrink-0" /><span>Human Services Campus<br/>204 S 12th Ave — Open 24hrs</span></div>
                  <div className="flex items-start gap-1.5"><MapPin className="w-3 h-3 text-primary mt-0.5 shrink-0" /><span>St. Vincent de Paul<br/>420 W Watkins St — Open until midnight</span></div>
                </div>
                <p className="mt-2">Can you get to either of these?</p>
              </div>
              <div className="ml-auto bg-primary text-primary-foreground rounded-2xl rounded-tr-md p-3 text-sm max-w-[75%]">
                yes the first one thank you
              </div>
              <div className="glass rounded-2xl rounded-tl-md p-3 text-sm text-foreground/90 max-w-[85%]">
                Great. When you get there, ask about their ID recovery program — it's your first step toward housing.
              </div>
            </div>
            {/* Input bar */}
            <div className="p-3 border-t border-border">
              <div className="glass rounded-full py-2.5 px-4 text-xs text-muted-foreground">Type a message...</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
