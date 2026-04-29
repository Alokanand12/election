import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useTransform, useMotionValue } from 'framer-motion';
import { 
  Vote, UserCheck, Search, MapPin, Trophy, MessageSquare, Send, X, 
  ChevronRight, ShieldCheck, CreditCard, Fingerprint, FileText,
  HelpCircle, ExternalLink, Smartphone, Globe, Lock, Mail, CheckCircle2, User, LogOut,
  Calendar, Map, Building2, QrCode, ArrowRight, Sparkles, ClipboardList, Info, 
  Download, History, UserPlus, Plane, Trash2, Home, ArrowLeft, Apple, Play
} from 'lucide-react';

// --- UTILS ---
const useMousePosition = () => {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const update = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', update);
    return () => window.removeEventListener('mousemove', update);
  }, []);
  return pos;
};

// --- COMPONENTS ---
const AmbientOrbs = () => (
  <div className="fixed inset-0 overflow-hidden pointer-events-none z-[-1]">
    <div className="ambient-orb w-[600px] h-[600px] bg-blue-600/10 top-[-10%] left-[-5%] animate-[orb-float_20s_infinite]" />
    <div className="ambient-orb w-[500px] h-[500px] bg-purple-600/10 bottom-[-10%] right-[-5%] animate-[orb-float_25s_infinite_reverse]" />
  </div>
);

const TiltCard = ({ children, className = "", onClick }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.div
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={`glass-2 glass-card-hover rounded-[3rem] p-10 relative transition-all duration-300 ${className} ${onClick ? 'cursor-pointer' : ''}`}
    >
      <div style={{ transform: "translateZ(50px)" }} className="h-full w-full">{children}</div>
    </motion.div>
  );
};

const AntiGravityWrapper = ({ children, delay = 0 }) => (
  <motion.div animate={{ y: [-20, 20, -20] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay }}>
    {children}
  </motion.div>
);

const SectionTitle = ({ children, subtitle }) => (
  <div className="text-center mb-28 px-4">
    <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} className="inline-flex items-center gap-2 glass-2 px-6 py-2 rounded-full text-[10px] font-black text-blue-400 mb-8 border-white/5 uppercase tracking-[0.3em]">
      <Sparkles size={14} /> Democracy Engine
    </motion.div>
    <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="text-6xl md:text-8xl font-black mb-8 bg-gradient-to-r from-white via-blue-200 to-indigo-400 bg-clip-text text-transparent tracking-tighter uppercase font-syne italic">
      {children}
    </motion.h2>
    <p className="text-slate-400 max-w-2xl mx-auto text-xl font-medium leading-relaxed tracking-tight">{subtitle}</p>
  </div>
);

// --- DIGITAL VOTER ID ---
const DigitalVoterID = ({ user }) => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-sm glass-2 rounded-[2.5rem] p-8 border-white/20 relative overflow-hidden group perspective-1000">
    <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-purple-600/10 pointer-events-none" />
    <div className="relative z-10">
      <div className="flex justify-between items-start mb-10">
        <div><div className="text-[10px] text-blue-400 font-black uppercase tracking-[0.2em] mb-1">ECI OFFICIAL</div><div className="font-syne font-black text-2xl tracking-tighter italic">IDENTITY</div></div>
        <QrCode size={48} className="text-white/20" />
      </div>
      <div className="flex gap-8 mb-10">
        <div className="w-28 h-28 rounded-3xl glass-2 border-white/10 flex items-center justify-center bg-slate-900 overflow-hidden shadow-2xl"><User size={70} className="text-slate-800 mt-6" /></div>
        <div className="flex-1">
          <div className="text-[10px] text-slate-500 uppercase font-black mb-1">Holder Name</div>
          <div className="font-syne font-bold text-2xl tracking-tighter capitalize mb-4">{user?.email?.split('@')[0] || 'Voter'}</div>
          <div className="text-[10px] text-slate-500 uppercase font-black mb-1">EPIC Number</div>
          <div className="font-mono text-blue-400 font-black text-lg">ECI{Math.floor(1000000 + Math.random() * 9000000)}</div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-6 pt-8 border-t border-white/10">
        <div><div className="text-[10px] text-slate-500 uppercase font-black mb-1">Status</div><div className="flex items-center gap-1.5 text-sm font-black text-green-400 uppercase tracking-tighter"><CheckCircle2 size={16} /> Verified</div></div>
        <div><div className="text-[10px] text-slate-500 uppercase font-black mb-1">Election</div><div className="text-sm font-black text-white uppercase tracking-tighter">15 MAY 2026</div></div>
      </div>
    </div>
  </motion.div>
);

// --- SUB-PAGES ---

const FormWizard = ({ title, onSubmit }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const steps = ['Personal', 'Location', 'Verfication', 'Confirmation'];
  
  const next = () => {
    if (step < 4) setStep(step + 1);
    else { setLoading(true); setTimeout(() => { setLoading(false); onSubmit(); }, 2000); }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between mb-12 px-6">
        {steps.map((s, i) => (
          <div key={i} className={`flex flex-col items-center gap-3 ${step === i+1 ? 'text-blue-400' : 'text-slate-600'}`}>
            <div className={`w-10 h-10 rounded-2xl border-2 flex items-center justify-center font-black transition-all ${step === i+1 ? 'border-blue-400 bg-blue-400/10 shadow-[0_0_20px_rgba(59,130,246,0.2)]' : 'border-slate-800'}`}>{i+1}</div>
            <span className="text-[10px] uppercase font-black tracking-[0.2em] hidden sm:block">{s}</span>
          </div>
        ))}
      </div>
      <div className="flex-1 overflow-y-auto px-6 no-scrollbar">
        {loading ? (
          <div className="flex flex-col items-center justify-center h-full gap-6 text-center">
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="w-20 h-20 border-4 border-blue-600 border-t-transparent rounded-full shadow-[0_0_40px_rgba(59,130,246,0.3)]" />
            <p className="font-syne font-black text-3xl tracking-tighter italic">ENCRYPTING DATA...</p>
          </div>
        ) : (
          <div className="space-y-8">
            <h3 className="text-5xl font-syne font-black tracking-tighter italic">{steps[step-1]}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2"><label className="text-[10px] uppercase font-black text-slate-500 ml-4">Full Name</label><input className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 outline-none focus:border-blue-500 transition-all font-medium" placeholder="Legal Name" /></div>
              <div className="space-y-2"><label className="text-[10px] uppercase font-black text-slate-500 ml-4">Identifier</label><input className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 outline-none focus:border-blue-500 transition-all font-medium" placeholder="ID Number" /></div>
            </div>
          </div>
        )}
      </div>
      <div className="p-6 flex gap-6 mt-auto">
        <button onClick={() => setStep(s => s-1)} disabled={step===1 || loading} className="flex-1 py-6 glass-2 rounded-3xl font-black uppercase text-xs tracking-[0.2em] disabled:opacity-10 transition-all hover:bg-white/5">BACK</button>
        <button onClick={next} disabled={loading} className="flex-[2] py-6 bg-blue-600 rounded-3xl font-syne font-black text-2xl hover:bg-blue-500 transition-all shadow-[0_20px_40px_rgba(37,99,235,0.3)] italic uppercase tracking-tighter">{step===4 ? 'COMPLETE APPLICATION' : 'SAVE & NEXT'}</button>
      </div>
    </div>
  );
};

// --- OVERLAY ENGINE ---

const PageOverlay = ({ type, onClose, onLogin, user, idData }) => {
  const [success, setSuccess] = useState("");
  const [subPage, setSubPage] = useState(null);
  const [search, setSearch] = useState("");
  const [epic, setEpic] = useState("");
  const [region, setRegion] = useState("National");
  const [verifying, setVerifying] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [boothData, setBoothData] = useState(null);
  const [liveData, setLiveData] = useState([
    { n: 'Democracy First', v: 45, c: 'bg-blue-600' },
    { n: 'Citizens United', v: 32, c: 'bg-purple-600' },
    { n: 'Equality Hub', v: 12, c: 'bg-indigo-600' }
  ]);

  useEffect(() => {
    if (type === 'voter-results') {
      setLiveData(prev => prev.map(p => ({ ...p, v: Math.floor(Math.random() * 60) + 10 })));
    }
  }, [type, region]);

  const handleBoothSearch = () => {
    if(!epic) return;
    setVerifying(true);
    setTimeout(() => {
      setVerifying(false);
      setBoothData({
        name: "St. Xavier's Secondary School",
        room: "Room No. 04",
        address: "12/B High Street, Sector 4, New Delhi",
        distance: "1.2 km away"
      });
      setSuccess("BOOTH LOCATED!");
      setTimeout(() => setSuccess(""), 3000);
    }, 1500);
  };

  const contentMap = {
    'voter-portal': { t: 'Voter Portal', i: <Globe size={48}/>, d: 'ECI Official Digital Interface.', items: [{n:'Download E-EPIC', type:'downloader'}, {n:'Track Application', type:'tracker'}, {n:'Information Hub', type:'info'}] },
    'registration': { t: 'Registration', i: <UserPlus size={48}/>, d: 'Claim Your Democratic Right.', items: [{n:'New Voter (Form 6)', type:'form'}, {n:'Overseas Voter', type:'form'}, {n:'Address Change', type:'form'}] },
    'candidate-profiles': { t: 'Candidate Profiles', i: <Search size={48}/>, d: 'Explore candidate backgrounds and manifestos.', isCandidates: true },
    'booth-locator': { t: 'Booth Locator', i: <MapPin size={48}/>, d: 'Find your assigned polling station easily.', isLocator: true },
    'voter-results': { t: 'Voter Results', i: <Trophy size={48}/>, d: 'Real-time updates on election counting.', isResults: true },
    'login': { isLogin: true },
    'profile': { isProfile: true },
    'id-details': { isID: true },
    'app-download': { isApp: true }
  };

  const candidates = [
    { n: 'Arjun Mehta', p: 'Progressive Party', v: 'Delhi North', s: 'Active' },
    { n: 'Sarah Khan', p: 'Citizen First', v: 'Mumbai South', s: 'Active' },
    { n: 'Rajesh Kumar', p: 'Common Man', v: 'Bangalore East', s: 'Verified' },
    { n: 'Priya Singh', p: 'Unity Front', v: 'Chennai West', s: 'Active' }
  ];

  const handleVerify = () => {
    setVerifying(true);
    setTimeout(() => {
      setVerifying(false);
      setSuccess(`${idData} VERIFIED!`);
      setTimeout(() => setSuccess(""), 3000);
    }, 2000);
  };

  const content = contentMap[type] || { isProfile: true };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-slate-950/95 backdrop-blur-3xl">
      <div className="absolute inset-0" onClick={onClose} />
      <motion.div initial={{ scale: 0.8, y: 100 }} animate={{ scale: 1, y: 0 }} className="glass-2 w-full max-w-5xl h-[750px] rounded-[4rem] p-12 md:p-20 relative z-10 border-white/10 shadow-2xl flex flex-col overflow-hidden">
        <button onClick={onClose} className="absolute top-12 right-12 w-16 h-16 rounded-full glass-2 flex items-center justify-center hover:bg-white/10 border-white/10 transition-all z-20"><X size={32}/></button>
        {success && <motion.div initial={{y:-100}} animate={{y:0}} className="absolute top-12 left-1/2 -translate-x-1/2 bg-green-500 text-white px-12 py-5 rounded-full font-syne font-black z-50 shadow-2xl tracking-tighter italic text-xl">{success}</motion.div>}
        
        <AnimatePresence mode="wait">
          {subPage ? (
            <motion.div key="sub" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} className="h-full flex flex-col">
              <button onClick={() => setSubPage(null)} className="text-blue-400 font-black mb-8 flex items-center gap-4 self-start hover:gap-6 transition-all tracking-widest text-xs"><ArrowLeft size={24}/> GO BACK</button>
              <div className="flex-1 overflow-hidden">
                {subPage.type === 'form' ? <FormWizard title={subPage.n} onSubmit={() => { setSuccess("VERIFIED!"); setSubPage(null); setTimeout(()=>setSuccess(""),3000); }} /> : 
                 subPage.type === 'downloader' ? (
                   <div className="py-20 text-center space-y-10">
                     <div className="w-32 h-32 bg-blue-600/20 rounded-full mx-auto flex items-center justify-center animate-pulse"><Download size={64} className="text-blue-400"/></div>
                     <h3 className="text-6xl font-syne font-black italic tracking-tighter">Secure Downloader</h3>
                     <p className="text-slate-400 text-xl">Generating your encrypted E-EPIC document...</p>
                     <button onClick={() => { setSuccess("DOWNLOADED!"); setSubPage(null); }} className="px-12 py-6 bg-blue-600 rounded-3xl font-black text-xl hover:scale-105 transition-all">START DOWNLOAD</button>
                   </div>
                 ) : subPage.type === 'tracker' ? (
                   <div className="py-20 text-center space-y-10">
                     <div className="w-32 h-32 bg-purple-600/20 rounded-full mx-auto flex items-center justify-center"><ClipboardList size={64} className="text-purple-400"/></div>
                     <h3 className="text-6xl font-syne font-black italic tracking-tighter">Live Tracker</h3>
                     <div className="max-w-md mx-auto space-y-4">
                       {['Application Received', 'Field Verification', 'EPIC Generated'].map((s,i) => (
                         <div key={i} className="flex items-center gap-4 text-left p-6 glass-2 rounded-2xl border-white/5">
                           <div className={`w-6 h-6 rounded-full ${i < 2 ? 'bg-green-500' : 'bg-slate-700'}`} />
                           <span className={i < 2 ? 'text-white' : 'text-slate-600'}>{s}</span>
                         </div>
                       ))}
                     </div>
                   </div>
                 ) :
                <div className="py-20 text-center"><h3 className="text-6xl font-syne font-black italic tracking-tighter">{subPage.n}</h3><p className="text-slate-400 text-xl mt-6">Module for {subPage.n} is fully operational.</p></div>}
              </div>
            </motion.div>
          ) : content.isID ? (
            <div className="py-10 text-center space-y-12 h-full flex flex-col justify-center">
              <h3 className="text-7xl font-syne font-black italic tracking-tighter text-blue-400">{idData}</h3>
              <p className="text-slate-400 text-2xl max-w-2xl mx-auto font-medium tracking-tight">Official validation for {idData} verified by ECI Security Protocols.</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-10">
                <div className="glass-2 p-10 rounded-[2.5rem] border-white/5 flex flex-col items-center gap-4 hover:scale-105 transition-all"><ShieldCheck className="text-blue-400" size={32}/><div className="font-black text-sm uppercase tracking-widest">Encrypted</div></div>
                <div className="glass-2 p-10 rounded-[2.5rem] border-white/5 flex flex-col items-center gap-4 hover:scale-105 transition-all"><Fingerprint className="text-purple-400" size={32}/><div className="font-black text-sm uppercase tracking-widest">Biometric</div></div>
                <div className="glass-2 p-10 rounded-[2.5rem] border-white/5 flex flex-col items-center gap-4 hover:scale-105 transition-all"><Lock className="text-indigo-400" size={32}/><div className="font-black text-sm uppercase tracking-widest">Secure</div></div>
              </div>
              <button onClick={handleVerify} disabled={verifying} className="mt-8 px-12 py-6 bg-blue-600 rounded-3xl font-black text-xl hover:scale-105 transition-all disabled:opacity-50">
                {verifying ? 'SYNCING DATA...' : `VERIFY ${idData.toUpperCase()}`}
              </button>
            </div>
          ) : content.isCandidates ? (
            <div className="py-10 space-y-12 h-full flex flex-col">
              <div className="flex justify-between items-end">
                <h2 className="text-7xl font-syne font-black italic tracking-tighter text-blue-400">Candidates</h2>
                <div className="w-80"><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search Candidate..." className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-blue-500 text-sm font-bold" /></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 overflow-y-auto pr-4 no-scrollbar">
                {candidates.filter(c => c.n.toLowerCase().includes(search.toLowerCase())).map((c, i) => (
                  <motion.div whileHover={{ scale: 1.02 }} onClick={() => setSelectedCandidate(c)} key={i} className="glass-2 p-8 rounded-[3rem] border-white/10 flex gap-8 items-center group hover:bg-white/5 transition-all cursor-pointer">
                    <div className="w-24 h-24 rounded-full bg-slate-800 flex items-center justify-center border-2 border-blue-500/30 overflow-hidden"><User size={48} className="text-slate-600 mt-4"/></div>
                    <div className="flex-1">
                      <div className="text-2xl font-syne font-black italic">{c.n}</div>
                      <div className="text-sm text-blue-400 font-bold uppercase tracking-widest mb-2">{c.p}</div>
                      <div className="text-[10px] text-slate-500 font-black uppercase tracking-widest">{c.v}</div>
                    </div>
                    <div className="px-4 py-2 bg-green-500/10 text-green-400 rounded-full text-[10px] font-black">{c.s}</div>
                  </motion.div>
                ))}
              </div>
              {selectedCandidate && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="absolute inset-x-12 bottom-12 top-40 glass-2 rounded-[3rem] z-50 p-12 backdrop-blur-3xl border-blue-500/20 shadow-2xl flex flex-col">
                  <button onClick={() => setSelectedCandidate(null)} className="absolute top-8 right-8 text-slate-500 hover:text-white"><X size={32}/></button>
                  <div className="flex gap-12 items-start mb-12">
                    <div className="w-48 h-48 rounded-[2.5rem] bg-slate-900 border-2 border-blue-500/20 flex items-center justify-center"><User size={100} className="text-slate-800 mt-10"/></div>
                    <div>
                      <h3 className="text-8xl font-syne font-black italic tracking-tighter mb-2">{selectedCandidate.n}</h3>
                      <div className="text-3xl text-blue-400 font-syne italic font-black uppercase">{selectedCandidate.p}</div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-8 flex-1 overflow-y-auto no-scrollbar">
                    {['Asset Declaration', 'Criminal Record: None', 'Past Projects', 'Education: Masters', 'Voter Satisfaction: 88%', 'Region Priority'].map(s => <div key={s} className="glass-2 p-8 rounded-3xl border-white/5 font-bold uppercase tracking-widest text-xs flex items-center justify-center text-center">{s}</div>)}
                  </div>
                </motion.div>
              )}
            </div>
          ) : content.isLocator ? (
            <div className="py-10 space-y-12 h-full flex flex-col text-center">
              <h2 className="text-7xl font-syne font-black italic tracking-tighter text-blue-400">Booth Locator</h2>
              <div className="max-w-md mx-auto w-full flex gap-4">
                <input value={epic} onChange={e=>setEpic(e.target.value)} placeholder="Enter EPIC Number" className="flex-1 bg-white/5 border border-white/10 rounded-[1.5rem] px-6 py-4 outline-none focus:border-blue-500 text-sm font-bold uppercase" />
                <button onClick={handleBoothSearch} disabled={verifying} className="px-8 bg-blue-600 rounded-[1.5rem] font-black text-xs">{verifying ? '...' : 'SEARCH'}</button>
              </div>
              <div className="flex-1 glass-2 rounded-[4rem] border-white/10 relative overflow-hidden flex flex-col items-center justify-center group p-12">
                 <div className="absolute inset-0 bg-slate-900 opacity-50 group-hover:opacity-30 transition-opacity" />
                 {boothData ? (
                   <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="relative z-10 space-y-6">
                      <div className="text-blue-400 font-black text-xl uppercase tracking-[0.3em]">{boothData.name}</div>
                      <div className="text-5xl font-syne font-black italic tracking-tighter">{boothData.room}</div>
                      <div className="text-slate-400 text-xl font-medium max-w-sm mx-auto">{boothData.address}</div>
                      <div className="inline-flex items-center gap-2 px-6 py-2 bg-green-500/20 text-green-400 rounded-full text-xs font-black"><MapPin size={16}/> {boothData.distance}</div>
                   </motion.div>
                 ) : (
                   <div className="relative z-10">
                     <MapPin size={80} className="text-slate-800 animate-pulse mx-auto mb-6" />
                     <div className="font-black text-slate-600 uppercase tracking-widest">Enter EPIC to reveal location</div>
                   </div>
                 )}
              </div>
            </div>
          ) : content.isResults ? (
            <div className="py-10 space-y-12 h-full flex flex-col">
              <div className="flex justify-between items-end">
                <h2 className="text-7xl font-syne font-black italic tracking-tighter text-blue-400">{region} Results</h2>
                <div className="flex gap-4">
                  {['National', 'State', 'City'].map(r => <button key={r} onClick={()=>setRegion(r)} className={`px-6 py-2 rounded-full text-[10px] font-black transition-all ${region === r ? 'bg-blue-600' : 'glass-2 border-white/5 hover:bg-white/5'}`}>{r.toUpperCase()}</button>)}
                </div>
              </div>
              <div className="space-y-8 overflow-y-auto pr-4 no-scrollbar">
                {liveData.map((p, i) => (
                  <div key={i} className="space-y-4">
                    <div className="flex justify-between font-syne font-black text-2xl"><span>{p.n}</span><span>{p.v}%</span></div>
                    <div className="h-4 w-full bg-white/5 rounded-full overflow-hidden"><motion.div initial={{ width: 0 }} animate={{ width: `${p.v}%` }} transition={{ duration: 1, ease: "easeOut" }} className={`h-full ${p.c}`} /></div>
                  </div>
                ))}
              </div>
            </div>
          ) : content.isApp ? (
            <div className="py-10 text-center space-y-12">
              <div className="w-28 h-28 bg-blue-600 rounded-[2.5rem] mx-auto flex items-center justify-center mb-8 shadow-2xl"><Smartphone size={56} /></div>
              <h3 className="text-6xl font-syne font-black italic tracking-tighter">Mobile Gateway</h3>
              <p className="text-slate-400 text-2xl max-w-md mx-auto font-medium tracking-tight">Carry the power of democracy in your pocket.</p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center px-12">
                <button className="flex-1 glass-2 p-10 rounded-[3rem] border-white/10 flex items-center justify-center gap-6 hover:bg-white/5 transition-all"><Apple size={40} /><div className="text-left"><div className="text-[10px] uppercase font-black text-slate-500">iOS STORE</div><div className="text-2xl font-black tracking-tighter">DOWNLOAD</div></div></button>
                <button className="flex-1 glass-2 p-10 rounded-[3rem] border-white/10 flex items-center justify-center gap-6 hover:bg-white/5 transition-all"><Play size={40} /><div className="text-left"><div className="text-[10px] uppercase font-black text-slate-500">PLAY STORE</div><div className="text-2xl font-black tracking-tighter">DOWNLOAD</div></div></button>
              </div>
            </div>
          ) : content.isLogin ? (
            <div className="max-w-md mx-auto w-full pt-16">
              <div className="text-center mb-16"><div className="w-24 h-24 bg-blue-600 rounded-[2rem] mx-auto flex items-center justify-center mb-8 shadow-2xl shadow-blue-500/30"><Lock size={48}/></div><h2 className="text-6xl font-syne font-black italic tracking-tighter uppercase">Vault Access</h2><p className="text-slate-400 text-lg mt-4 font-medium">Secure Voter Authentication</p></div>
              <form onSubmit={(e) => { e.preventDefault(); onLogin({email: e.target.email.value}); onClose(); }} className="space-y-6">
                <input name="email" required type="email" placeholder="Access Email" className="w-full bg-white/5 border border-white/10 rounded-[2.5rem] py-8 px-10 outline-none focus:border-blue-500 text-xl font-medium transition-all" />
                <input required type="password" placeholder="Access Key" className="w-full bg-white/5 border border-white/10 rounded-[2.5rem] py-8 px-10 outline-none focus:border-blue-500 text-xl font-medium transition-all" />
                <button className="w-full py-8 bg-blue-600 rounded-[2.5rem] font-syne font-black text-3xl hover:scale-[1.02] active:scale-95 transition-all shadow-2xl shadow-blue-600/20 italic tracking-tighter">ENTER PORTAL</button>
              </form>
            </div>
          ) : content.isProfile ? (
            <div className="flex flex-col md:flex-row gap-20 items-center h-full">
              <div className="flex-1 text-center md:text-left"><h2 className="text-8xl font-syne font-black mb-8 tracking-tighter capitalize italic leading-[0.8]">{user?.email?.split('@')[0] || 'Voter'}</h2><p className="text-slate-400 text-3xl mb-12 font-medium tracking-tight">Voter Status: <span className="text-green-400 font-syne italic">VALIDATED</span>. Your profile is synced with ECI servers.</p></div>
              <div className="flex-none shadow-[0_0_100px_rgba(59,130,246,0.15)] rounded-[2.5rem]"><DigitalVoterID user={user} /></div>
            </div>
          ) : (
            <div className="flex flex-col h-full">
              <div className="flex items-start gap-12 mb-20"><div className="w-32 h-32 rounded-[3rem] glass-2 flex items-center justify-center text-blue-400 shadow-2xl border-white/5">{content.i}</div><div><h2 className="text-8xl font-syne font-black mb-4 tracking-tighter italic leading-[0.8]">{content.t}</h2><p className="text-slate-400 text-3xl max-w-2xl font-medium tracking-tight">{content.d}</p></div></div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-1 overflow-y-auto pr-6 no-scrollbar">
                {content.items?.map((item, i) => (
                  <motion.button key={i} whileHover={{ x: 15, scale: 1.02 }} onClick={() => setSubPage(item)} className="p-10 glass-2 rounded-[3.5rem] text-left hover:bg-white/5 border border-white/5 flex justify-between items-center group transition-all">
                    <span className="font-syne font-black text-3xl tracking-tighter italic group-hover:text-blue-400 transition-colors uppercase">{item.n}</span><ChevronRight size={32} className="text-slate-800 group-hover:text-blue-400 group-hover:translate-x-3 transition-all" />
                  </motion.button>
                ))}
              </div>
            </div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};

// --- AI GUIDE ---

const ElectionMitra = () => {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([{ text: "Namaste! I am your Zero-Gravity Guide. Let's explore this premium portal together.", bot: true }]);
  const [val, setVal] = useState("");
  const scroll = useRef(null);
  useEffect(() => { if(scroll.current) scroll.current.scrollTop = scroll.current.scrollHeight; }, [msgs]);
  const send = () => {
    if(!val.trim()) return;
    setMsgs([...msgs, { text: val, bot: false }]);
    setVal("");
    setTimeout(() => {
      let r = "Our platform features 4 primary modules: Odyssey, Verification, Portal, and Profile. How can I help you navigate today?";
      setMsgs(prev => [...prev, { text: r, bot: true }]);
    }, 1000);
  };
  return (
    <div className="fixed bottom-10 right-10 z-[100]">
      <motion.button whileHover={{ scale: 1.1 }} onClick={() => setOpen(!open)} className="w-20 h-20 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-[0_20px_50px_rgba(37,99,235,0.4)] relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent group-hover:rotate-180 transition-transform duration-1000" />
        {open ? <X size={32} /> : <MessageSquare size={32} />}
      </motion.button>
      <AnimatePresence>{open && (
        <motion.div initial={{ opacity: 0, y: 50, scale: 0.8 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 50, scale: 0.8 }} className="absolute bottom-28 right-0 w-[400px] glass-2 rounded-[3rem] overflow-hidden shadow-2xl flex flex-col h-[600px] border-white/10">
          <div className="bg-blue-600/30 p-8 border-b border-white/10 font-syne font-black italic tracking-tighter text-xl">ELECTION MITRA</div>
          <div ref={scroll} className="flex-1 overflow-y-auto p-8 space-y-6 no-scrollbar">
            {msgs.map((m, i) => (<div key={i} className={`p-6 rounded-[2rem] text-sm font-medium leading-relaxed ${m.bot ? 'bg-white/5 border border-white/5' : 'bg-blue-600 text-white ml-auto max-w-[85%] shadow-xl shadow-blue-600/20'}`}>{m.text}</div>))}
          </div>
          <div className="p-6 border-t border-white/10 flex gap-4"><input value={val} onChange={e=>setVal(e.target.value)} onKeyPress={e=>e.key==='Enter'&&send()} className="flex-1 bg-white/5 rounded-[1.5rem] px-6 py-4 outline-none text-sm font-medium focus:border-blue-500 transition-all" placeholder="Type your query..." /><button onClick={send} className="w-14 h-14 rounded-[1.5rem] bg-blue-600 flex items-center justify-center text-white hover:scale-105 active:scale-95 transition-all"><Send size={24} /></button></div>
        </motion.div>
      )}</AnimatePresence>
    </div>
  );
};

// --- APP ---

export default function App() {
  const [page, setPage] = useState(null);
  const [user, setUser] = useState(null);
  const [idData, setIdData] = useState("");

  return (
    <div className={`relative min-h-screen selection:bg-blue-600 text-white font-sans ${page ? 'overflow-hidden' : ''}`}>
      <AmbientOrbs /><div className="mesh-gradient" />
      
      <nav className="fixed top-0 w-full z-[90] p-6">
        <div className="w-full glass-2 p-6 rounded-[2.5rem] flex justify-between items-center border-white/10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)]">
          <div className="flex items-center gap-4 cursor-pointer group" onClick={() => window.scrollTo({top:0, behavior:'smooth'})}>
            <div className="w-14 h-14 bg-blue-600 rounded-[1.2rem] flex items-center justify-center group-hover:rotate-12 transition-transform shadow-[0_10px_30px_rgba(37,99,235,0.4)]"><Vote size={32} /></div>
            <span className="font-syne font-black text-4xl tracking-tighter italic uppercase">EELECT</span>
          </div>
          <div className="hidden lg:flex gap-12 text-[11px] font-black uppercase tracking-[0.3em] text-slate-400">
            {['Odyssey', 'Verification'].map(s => <button key={s} onClick={() => { const el = document.getElementById(s.toLowerCase()); if(el) window.scrollTo({top: el.offsetTop - 120, behavior:'smooth'}); }} className="nav-link hover:text-blue-400 transition-colors uppercase">{s}</button>)}
            <button onClick={() => setPage('voter-portal')} className="nav-link hover:text-blue-400 transition-colors uppercase">Portal Hub</button>
          </div>
          {user ? (
            <div className="flex items-center gap-6">
              <button onClick={() => setPage('profile')} className="flex items-center gap-4 glass-2 px-6 py-3 rounded-[1.5rem] hover:bg-white/5 transition-all active:scale-95 border-white/10">
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-syne font-black text-xl italic uppercase shadow-xl">{user.email[0]}</div>
                <div className="text-sm font-black text-blue-400 hidden sm:block uppercase tracking-tighter">{user.email.split('@')[0]}</div>
              </button>
              <button onClick={() => setUser(null)} className="p-4 glass-2 rounded-[1.5rem] hover:text-red-400 hover:bg-red-400/10 transition-all border-white/10"><LogOut size={24} /></button>
            </div>
          ) : (
            <button onClick={() => setPage('login')} className="px-10 py-5 bg-white text-slate-950 rounded-[1.5rem] text-xs font-black uppercase tracking-[0.2em] hover:scale-105 active:scale-95 transition-all shadow-[0_20px_40px_rgba(255,255,255,0.15)]">ACCESS PORTAL</button>
          )}
        </div>
      </nav>

      <main className="pt-32">
        <section className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
          <AntiGravityWrapper><div className="w-48 h-48 glass-2 rounded-[3rem] flex items-center justify-center mb-16 border-white/10 shadow-[0_0_100px_rgba(37,99,235,0.2)]"><Vote size={120} className="text-white" /></div></AntiGravityWrapper>
          <motion.h1 initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} className="text-8xl md:text-[11rem] font-syne font-black mb-12 tracking-tighter uppercase leading-[0.8] italic">Empower <br/>Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-600">Future.</span></motion.h1>
          <p className="text-slate-400 max-w-4xl mb-20 text-2xl md:text-4xl font-medium tracking-tight opacity-70">Experience the world's most advanced democratic education interface.</p>
          <div className="flex flex-col sm:flex-row gap-8">
            <button onClick={() => setPage('registration')} className="px-16 py-10 bg-white text-slate-950 rounded-[2.5rem] font-syne font-black text-3xl hover:scale-110 active:scale-95 transition-all flex items-center gap-6 shadow-[0_40px_80px_rgba(255,255,255,0.15)] italic uppercase tracking-tighter">Start Odyssey <ArrowRight size={40}/></button>
            <button onClick={() => setPage('voter-portal')} className="px-16 py-10 glass-2 rounded-[2.5rem] font-syne font-black text-3xl border border-white/10 hover:bg-white/5 active:scale-95 transition-all italic uppercase tracking-tighter">Portal Hub</button>
          </div>
        </section>

        <section id="odyssey" className="py-64 relative">
          <SectionTitle subtitle="A seamless digital journey from onboarding to the ballot box.">The Voting Odyssey</SectionTitle>
          <div className="max-w-7xl mx-auto px-10 grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              { id:'registration', t:'Registration', d:'Join the sovereign roll and secure your democratic franchise.', i:<UserPlus className="text-blue-400" size={48}/> },
              { id:'candidate-profiles', t:'Know Candidates', d:'Review end-to-end verified profiles and institutional records.', i:<Search className="text-purple-400" size={48}/> },
              { id:'booth-locator', t:'Booth Locator', d:'Precise geo-spatial tracking for your assigned polling hub.', i:<MapPin className="text-pink-400" size={48}/> },
              { id:'voter-results', t:'Voter Results', d:'Real-time algorithmic updates on counting and democratic shifts.', i:<Trophy className="text-yellow-400" size={48}/> }
            ].map((s, i) => (
              <AntiGravityWrapper key={i} delay={i*0.2}>
                <TiltCard className="h-full flex flex-col justify-between group" onClick={() => setPage(s.id)}>
                  <div className="mb-12"><div className="mb-10 w-24 h-24 glass-2 rounded-[2rem] flex items-center justify-center border-white/10 shadow-xl group-hover:scale-110 transition-transform">{s.i}</div><h3 className="text-6xl font-syne font-black mb-8 tracking-tighter italic">{s.t}</h3><p className="text-slate-400 text-2xl leading-relaxed font-medium tracking-tight opacity-80">{s.d}</p></div>
                  <div className="w-full py-8 glass-2 rounded-[2.5rem] font-syne font-black text-blue-400 flex items-center gap-4 justify-center group-hover:bg-blue-600 group-hover:text-white transition-all text-2xl italic uppercase tracking-tighter">INITIATE EXPLORATION <ChevronRight size={32}/></div>
                </TiltCard>
              </AntiGravityWrapper>
            ))}
          </div>
        </section>

        <section id="verification" className="py-64 px-10 relative">
          <SectionTitle subtitle="Interact with document profiles to understand security standards.">Identity Vault</SectionTitle>
          <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-10">
            {[
              { n: 'Aadhaar Card', i: <Fingerprint /> },
              { n: 'Voter ID', i: <CreditCard /> },
              { n: 'Passport', i: <Globe /> },
              { n: 'PAN Card', i: <ShieldCheck /> },
              { n: 'Driving License', i: <Map /> },
              { n: 'Pension Doc', i: <FileText /> }
            ].map((d, i) => (
              <motion.div onClick={() => { setIdData(d.n); setPage('id-details'); }} whileHover={{ y: -30, scale: 1.05 }} key={i} className="glass-2 p-16 rounded-[4rem] border-white/5 text-center relative group cursor-pointer overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.6)]">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="w-20 h-20 bg-white/5 rounded-[2rem] flex items-center justify-center mx-auto mb-10 text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-2xl">{d.i}</div>
                <h4 className="font-syne font-black text-3xl mb-4 tracking-tighter italic">{d.n}</h4>
                <p className="text-[10px] text-blue-500 font-black uppercase tracking-[0.4em] opacity-40 group-hover:opacity-100 transition-opacity">SECURE VIEW</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="py-80 px-10 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} className="max-w-7xl mx-auto glass-2 p-32 md:p-48 rounded-[6rem] border-white/10 relative overflow-hidden shadow-[0_150px_300px_-50px_rgba(0,0,0,1)]">
            <div className="absolute -top-64 -left-64 w-[600px] h-[600px] bg-blue-600/10 blur-[200px] rounded-full" />
            <h2 className="text-8xl md:text-[11rem] font-syne font-black mb-16 tracking-tighter uppercase leading-[0.7] italic">Ready <br/>to Lead?</h2>
            <p className="text-slate-400 mb-20 text-3xl max-w-3xl mx-auto font-medium tracking-tight leading-relaxed">Join the global elite of digital democracy. Download the command center or initialize registration.</p>
            <div className="flex flex-col sm:flex-row gap-10 justify-center">
              <button onClick={() => setPage('app-download')} className="px-20 py-10 bg-blue-600 rounded-[3rem] font-syne font-black text-4xl hover:scale-110 active:scale-95 transition-all shadow-[0_30px_100px_rgba(37,99,235,0.4)] italic uppercase tracking-tighter">Download App</button>
              <button onClick={() => setPage('registration')} className="px-20 py-10 glass-2 rounded-[3rem] font-syne font-black text-4xl border border-white/10 hover:bg-white/5 active:scale-95 transition-all shadow-2xl italic uppercase tracking-tighter">Register Now</button>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="p-48 border-t border-white/5 bg-slate-950/80">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-32">
            <div className="col-span-2">
              <div className="flex gap-10 mb-10 text-blue-400 items-center font-syne font-black text-7xl tracking-tighter italic uppercase drop-shadow-[0_0_30px_rgba(59,130,246,0.3)]"><Vote size={90}/> EELECT</div>
              <p className="text-slate-400 text-2xl font-medium max-w-md">Empowering the next generation of voters through cutting-edge technology and education.</p>
            </div>
            <div>
              <h4 className="font-black text-xs uppercase tracking-[0.4em] mb-10 text-white">Platform</h4>
              <ul className="space-y-4 text-slate-500 font-bold uppercase text-[10px] tracking-widest">
                <li className="hover:text-blue-400 cursor-pointer">Odyssey</li>
                <li className="hover:text-blue-400 cursor-pointer">Verification</li>
                <li className="hover:text-blue-400 cursor-pointer">Portal Hub</li>
                <li className="hover:text-blue-400 cursor-pointer">AI Mitra</li>
              </ul>
            </div>
            <div>
              <h4 className="font-black text-xs uppercase tracking-[0.4em] mb-10 text-white">Legal</h4>
              <ul className="space-y-4 text-slate-500 font-bold uppercase text-[10px] tracking-widest">
                <li className="hover:text-blue-400 cursor-pointer">Privacy Policy</li>
                <li className="hover:text-blue-400 cursor-pointer">Terms of Service</li>
                <li className="hover:text-blue-400 cursor-pointer">ECI Guidelines</li>
                <li className="hover:text-blue-400 cursor-pointer">Cookie Policy</li>
              </ul>
            </div>
          </div>
          <div className="h-0.5 bg-white/5 mb-12" />
          <div className="flex flex-col md:flex-row justify-between items-center gap-10">
            <p className="text-slate-600 text-xs font-black uppercase tracking-[0.6em] opacity-30">PROPRIETARY DEMOCRACY OS v5.2.0 PRESTIGE</p>
            <div className="flex gap-8">
              {['TW', 'IG', 'LI', 'FB'].map(s => <div key={s} className="w-12 h-12 rounded-xl glass-2 flex items-center justify-center text-[10px] font-black hover:bg-blue-600 transition-all cursor-pointer">{s}</div>)}
            </div>
          </div>
        </div>
      </footer>

      <AnimatePresence>{page && <PageOverlay type={page} onClose={() => setPage(null)} onLogin={setUser} user={user} idData={idData} />}</AnimatePresence>
      <ElectionMitra />
    </div>
  );
}
