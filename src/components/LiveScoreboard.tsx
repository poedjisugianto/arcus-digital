import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Trophy, Clock, X, Swords, Medal, LayoutList, Target, ChevronRight, ChevronDown, ListFilter, Info, Activity, Monitor, Search, Check, Maximize2, Pause, Play, ChevronLeft, Youtube, Heart, AlertTriangle, Award, Sparkles, ArrowUp } from 'lucide-react';
import { ArcheryEvent, CategoryType, Match, TargetType, Sponsorship } from '../types';
import { CATEGORY_LABELS, getCategoryDisplayName } from '../constants';
import ArcusLogo from './ArcusLogo';
import { motion, AnimatePresence } from 'motion/react';
import { resolveGoogleDriveUrl } from '../lib/photoService';
import { buildRankedArchersForElimination } from '../lib/bracketSeeding';

interface Props {
  state: ArcheryEvent;
  onBack: () => void;
  onViewMedalStandings?: () => void;
  startInTVMode?: boolean;
}

const SponsorMatras = () => {
  const [index, setIndex] = useState(0);
  const sponsors = [
    { title: "HIT THE TARGET", desc: "ARCUS DIGITAL - SMART ARCHERY SYSTEM", color: "bg-arcus-red" },
    { title: "POWERED BY", desc: "TRADITIONAL ARCHERY INDONESIA", color: "bg-slate-900" },
    { title: "OFFICIAL PARTNER", desc: "LOCAL CLUB ARCHERY INDONESIA", color: "bg-blue-900" }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex(prev => (prev + 1) % sponsors.length);
    }, 180000); // 3 Menit (180 detik)
    return () => clearInterval(timer);
  }, []);

  const current = sponsors[index];

  return (
    <div className={`hidden xl:flex items-center gap-4 ${current.color} rounded-lg px-6 py-2 border border-white/10 shadow-lg animate-in fade-in duration-1000 overflow-hidden relative group shrink-0`}>
       <div className="absolute inset-0 bg-white/5 skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-[2000ms]" />
       <div className="relative z-10 flex flex-col">
          <p className="text-[8px] font-black text-white/90 uppercase italic tracking-[0.2em]">{current.title}</p>
          <p className="text-white text-xs font-black uppercase italic tracking-tighter">{current.desc}</p>
       </div>
    </div>
  );
};

const FooterSponsorshipSlider = ({ tournamentName, sponsorships, isTVMode }: { tournamentName: string, sponsorships?: Sponsorship[], isTVMode: boolean }) => {
  const [index, setIndex] = useState(0);
  const sponsors = useMemo(() => {
    if (sponsorships && sponsorships.length > 0) {
      return sponsorships.map(s => ({
        title: s.title || "OFFICIAL PARTNER",
        name: s.name || "PARTNER RESMI",
        logoUrl: s.logoUrl || '',
        icon: s.logoUrl ? null : <Award className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400" />
      }));
    }
    return [
      { title: "HOSTED BY", name: tournamentName, logoUrl: '', icon: <Trophy className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400" /> },
      { title: "OFFICIAL PARTNER", name: "ARCUS DIGITAL ARCHERY", logoUrl: '', icon: <Activity className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-400" /> },
      { title: "SUPPORTED BY", name: "TRADITIONAL ARCHERY ID", logoUrl: '', icon: <Medal className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400" /> },
      { title: "EQUIPMENT BY", name: "ARCUS PRO SHOP", logoUrl: '', icon: <Target className="w-5 h-5 sm:w-6 sm:h-6 text-blue-400" /> }
    ];
  }, [tournamentName, sponsorships]);

  useEffect(() => {
    if (sponsors.length <= 1) return;
    const timer = setInterval(() => {
      setIndex(prev => (prev + 1) % sponsors.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [sponsors.length]);

  const current = sponsors[index] || sponsors[0];

  return (
    <div className={`border flex items-center min-w-0 transition-all duration-700 ${
      isTVMode 
        ? 'rounded-2xl px-4 sm:px-5 py-2.5 sm:py-3 gap-3 sm:gap-4 bg-slate-900/90 border-white/20 text-white shadow-2xl backdrop-blur-md' 
        : 'rounded-xl sm:rounded-2xl px-3 sm:px-4 py-2 sm:py-2.5 gap-3 sm:gap-3.5 bg-white border-slate-200/90 text-slate-900 shadow-sm ring-1 ring-slate-100'
    }`}>
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.35 }}
          className={`flex items-center min-w-0 flex-1 ${isTVMode ? 'gap-3 sm:gap-4' : 'gap-3 sm:gap-3.5'}`}
        >
          {/* Balanced Logo Showcase Box */}
          <div className={`bg-white border border-slate-200/90 shadow-2xs flex items-center justify-center shrink-0 overflow-hidden ${
            isTVMode
              ? 'h-12 sm:h-15 min-w-[3.25rem] sm:min-w-[4.25rem] px-2.5 py-1 rounded-xl'
              : 'h-10 sm:h-12 min-w-[2.75rem] sm:min-w-[3.5rem] px-2 sm:px-2.5 py-1 rounded-xl'
          }`}>
            {current.logoUrl ? (
              <img 
                src={resolveGoogleDriveUrl(current.logoUrl)} 
                alt={current.name} 
                className={`w-auto object-contain drop-shadow-2xs ${
                  isTVMode
                    ? 'max-h-10 sm:max-h-12 max-w-[120px] sm:max-w-[160px]'
                    : 'max-h-8 sm:max-h-10 max-w-[96px] sm:max-w-[140px]'
                }`}
                referrerPolicy="no-referrer" 
                onError={(e) => {
                  (e.currentTarget as HTMLElement).style.display = 'none';
                  const fallback = e.currentTarget.parentElement?.querySelector('.logo-fallback');
                  if (fallback) (fallback as HTMLElement).style.display = 'flex';
                }}
              />
            ) : null}
            <div 
              className={`logo-fallback ${current.logoUrl ? 'hidden' : 'flex'} items-center justify-center w-full h-full bg-slate-900 text-amber-400 font-black font-oswald rounded-lg uppercase tracking-wider px-2 ${
                isTVMode ? 'text-sm sm:text-base' : 'text-xs sm:text-sm'
              }`}
            >
              {current.icon || (current.name ? current.name.substring(0, 2) : <Award className="w-4 h-4 text-amber-400" />)}
            </div>
          </div>

          {/* Sponsor Title & Name */}
          <div className="min-w-0 overflow-hidden">
            <div className="flex items-center gap-1.5 mb-0.5">
              <span className={`font-black uppercase tracking-[0.2em] rounded-full font-mono shadow-2xs ${
                isTVMode 
                  ? 'text-[8px] sm:text-[9.5px] px-2.5 py-0.5 bg-amber-400/20 text-amber-300 border border-amber-400/30' 
                  : 'text-[7.5px] sm:text-[9px] px-2.5 py-0.5 bg-slate-900 text-amber-300'
              }`}>
                {current.title}
              </span>
              {sponsors.length > 1 && (
                <span className={`text-[8px] sm:text-[9px] font-bold ${isTVMode ? 'text-white/60' : 'text-slate-500'}`}>
                  • {index + 1}/{sponsors.length}
                </span>
              )}
            </div>
            <p className={`font-black font-oswald uppercase italic tracking-wider truncate leading-tight ${
              isTVMode ? 'text-sm sm:text-xl text-white' : 'text-xs sm:text-base text-slate-950'
            }`}>
              {current.name}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

const TVVideoSponsor = ({ sponsorships }: { sponsorships?: Sponsorship[] }) => {
  const [index, setIndex] = useState(0);
  const sponsorsWithVideo = useMemo(() => 
    (sponsorships || []).filter(s => s.videoUrl), 
    [sponsorships]
  );

  useEffect(() => {
    if (sponsorsWithVideo.length <= 1) return;
    const timer = setInterval(() => {
      setIndex(prev => (prev + 1) % sponsorsWithVideo.length);
    }, 60000); 
    return () => clearInterval(timer);
  }, [sponsorsWithVideo.length]);

  if (sponsorsWithVideo.length === 0) return null;

  const current = sponsorsWithVideo[index];
  
  const getEmbedUrl = (url: string) => {
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
      const match = url.match(regExp);
      const id = (match && match[2].length === 11) ? match[2] : null;
      if (id) return `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&controls=0&loop=1&playlist=${id}`;
    }
    return url;
  };

  return (
    <div className="w-full h-full bg-black rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white/5 relative group">
       <iframe 
         src={getEmbedUrl(current.videoUrl!)} 
         className="w-full h-full border-0" 
         allow="autoplay; encrypted-media" 
         allowFullScreen
         title={`Sponsor Video: ${current.name}`}
       />
       <div className="absolute top-8 left-8 flex items-center gap-3">
          <div className="bg-slate-950/80 backdrop-blur-md px-4 py-2 rounded-xl flex items-center gap-3 border border-white/10">
             <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
             <span className="text-[10px] font-black text-white uppercase tracking-widest">ARCUS BROADCAST</span>
          </div>
       </div>
       <div className="absolute bottom-8 left-8 right-8">
          <div className="bg-slate-950/80 backdrop-blur-md p-6 rounded-2xl flex items-center justify-between border border-white/10">
             <div className="flex items-center gap-4">
                {current.logoUrl && <img src={resolveGoogleDriveUrl(current.logoUrl)} className="w-12 h-12 rounded-xl object-contain bg-white p-2" alt="" referrerPolicy="no-referrer" />}
                <div>
                  <p className="text-[10px] font-black text-white/80 uppercase tracking-[0.2em]">{current.title}</p>
                  <p className="text-xl font-black text-white uppercase font-oswald italic tracking-wider">{current.name}</p>
                </div>
             </div>
          </div>
       </div>
    </div>
  );
};

const LiveScoreboard: React.FC<Props> = ({ state, onBack, onViewMedalStandings, startInTVMode = false }) => {
  const settings: any = state?.settings || {};
  const [activeTab, setActiveTab] = useState<'KUALIFIKASI' | 'ELIMINASI'>('KUALIFIKASI');
  const [filterCategory, setFilterCategory] = useState<CategoryType | string>(CategoryType.ADULT_PUTRA);
  const eventCategories = useMemo(() => {
    if (settings.categoryConfigs && Object.keys(settings.categoryConfigs).length > 0) {
      return Object.keys(settings.categoryConfigs).filter((c: string) => c !== CategoryType.OFFICIAL);
    }
    return (Object.keys(CategoryType) as CategoryType[]).filter(c => c !== CategoryType.OFFICIAL);
  }, [settings.categoryConfigs]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeSession, setActiveSession] = useState<string>('QUAL');
  const [isTVMode, setIsTVMode] = useState(startInTVMode);
  const [isPaused, setIsPaused] = useState(false);
  const [elimDisplayMode, setElimDisplayMode] = useState<'CARDS' | 'BRACKET'>('BRACKET');
  const [showSearch, setShowSearch] = useState(false);
  const [expandedRowId, setExpandedRowId] = useState<string | null>(null);
  const [showQualifiedOnly, setShowQualifiedOnly] = useState(false);
  const [pageRange, setPageRange] = useState<number | 'ALL'>('ALL');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const pageSize = 25;
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const handleScroll = () => {
      setShowScrollTop(el.scrollTop > 250);
    };
    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setPageRange('ALL');
    setShowQualifiedOnly(false);
  }, [filterCategory, activeSession]);

  const config = (settings.categoryConfigs || {})[filterCategory];
  const archersList = state?.archers || [];

  // TV Mode Auto-Rotation
  useEffect(() => {
    if (!isTVMode || isPaused || eventCategories.length === 0) return;

    const timer = setInterval(() => {
      setFilterCategory(prev => {
        const currentIndex = eventCategories.indexOf(prev as any);
        const nextIndex = (currentIndex + 1) % eventCategories.length;
        return eventCategories[nextIndex] || prev;
      });
      setActiveSession('QUAL');
      
      // Reset scroll when category changes
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 20000); // Cycle every 20 seconds

    return () => clearInterval(timer);
  }, [isTVMode, isPaused, eventCategories]);

  // TV Mode Auto-Scrolling
  useEffect(() => {
    if (!isTVMode || isPaused) return;

    let scrollInterval: NodeJS.Timeout;
    let direction = 1;
    
    const startScrolling = () => {
      scrollInterval = setInterval(() => {
        if (scrollContainerRef.current) {
          const { scrollTop, scrollHeight, clientHeight } = scrollContainerRef.current;
          
          if (direction === 1 && scrollTop + clientHeight >= scrollHeight - 2) {
            // Stay at bottom for a bit
            clearInterval(scrollInterval);
            setTimeout(() => {
              direction = -1;
              startScrolling();
            }, 5000);
          } else if (direction === -1 && scrollTop <= 0) {
            // Stay at top for a bit
            clearInterval(scrollInterval);
            setTimeout(() => {
              direction = 1;
              startScrolling();
            }, 5000);
          } else {
            scrollContainerRef.current.scrollBy({ top: direction * 0.5, behavior: 'auto' });
          }
        }
      }, 30); // Very smooth slow scroll
    };

    startScrolling();
    return () => clearInterval(scrollInterval);
  }, [isTVMode, isPaused, filterCategory]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {
            console.error(`Error attempting to enable fullscreen: ${err.message}`);
        });
        setIsTVMode(true);
    } else {
        document.exitFullscreen();
        setIsTVMode(false);
    }
  };

  const availableSessions = useMemo(() => {
    const sessions = ['QUAL'];
    if (config?.eliminationStages) {
      config.eliminationStages.forEach(size => {
        sessions.push(`ELIM_${size}`);
      });
    }
    return sessions;
  }, [config]);

  const isSmallTarget = config?.targetType === TargetType.PUTA || config?.targetType === TargetType.TRADITIONAL_PUTA;
  const isSixRing = config?.targetType === TargetType.TRADITIONAL_6_RING;
  const isFiveRing = config?.targetType === TargetType.FACE_5_RING;
  const labelSix = isSmallTarget ? '2s' : (isFiveRing ? '5s' : (isSixRing ? '6s' : '10s/X'));
  const labelFive = isSmallTarget ? '1s' : (isFiveRing ? '4s' : (isSixRing ? '5s' : '9s'));

  const matches = useMemo(() => {
    return (state?.matches as any)?.[filterCategory] || [];
  }, [state?.matches, filterCategory]);

  const scoredEliminationSeeds = useMemo(() => {
    const archersInCat = archersList.filter(a => a.category === filterCategory);
    return buildRankedArchersForElimination(archersInCat, state?.scores || [], config).filter(a => (a.total || 0) > 0);
  }, [archersList, state?.scores, filterCategory, config]);

  const resolveBracketArcher = (explicitId?: string, seedRank?: number, match?: Match) => {
    if (explicitId) return archersList.find(a => a.id === explicitId);
    if (seedRank && match && !match.winnerId && match.scoreA === 0 && match.scoreB === 0 && !match.isShootOff) {
      return scoredEliminationSeeds[seedRank - 1];
    }
    return undefined;
  };

  const roundsData = useMemo(() => {
    const rounds: Record<string, Match[]> = {};
    matches.forEach((m: Match) => {
      if (!rounds[m.round]) rounds[m.round] = [];
      rounds[m.round].push(m);
    });
    
    const sortedRounds = Object.keys(rounds).sort((a, b) => parseInt(b) - parseInt(a));
    const data = sortedRounds.filter(r => parseInt(r) > 1).map(r => {
      const roundNum = parseInt(r);
      return {
        label: roundNum === 2 ? 'FINAL' : roundNum === 4 ? 'SEMI FINAL (4 BESAR)' : roundNum === 8 ? 'QUARTER FINAL (8 BESAR)' : roundNum === 16 ? '1/8 FINAL (16 BESAR)' : roundNum === 32 ? '1/16 FINAL (32 BESAR)' : roundNum === 64 ? '1/32 FINAL (64 BESAR)' : `1/${roundNum/2} FINAL`,
        round: roundNum,
        matches: rounds[r].sort((a, b) => (a.matchNo || 0) - (b.matchNo || 0))
      };
    });

    if (rounds["1"]) {
      data.push({ label: 'PEREBUTAN JUARA 3 / PENENTUAN JUARA', round: 1, matches: rounds["1"] });
    }
    return data;
  }, [matches]);

  const currentCutoffInfo = useMemo(() => {
    const rawStages = config?.eliminationStages && config.eliminationStages.length > 0
      ? [...config.eliminationStages].map((s: any) => parseInt(s)).filter((s: number) => !isNaN(s) && s > 0).sort((a: number, b: number) => b - a)
      : [];
    const h2h = config?.h2hStartSize || (matches.length > 0 ? Math.max(...matches.map((m: Match) => parseInt(m.round))) : 0);

    // KUALIFIKASI:
    if (activeSession === 'QUAL') {
      // Jika ada tahapan penyaringan bertahap (contoh [32, 16]), tahap pertama adalah 32 Besar
      if (rawStages.length > 0) {
        const firstStage = rawStages[0];
        return {
          size: firstStage,
          label: `${firstStage} BESAR`,
          fullLabel: `BATAS LOLOS PENYARINGAN (${firstStage} BESAR)`,
          subLabel: `Lolos ke Babak Penyaringan ${firstStage} Besar`
        };
      }
      // Jika langsung ke aduan (H2H)
      if (h2h > 0) {
        return {
          size: h2h,
          label: `${h2h} BESAR`,
          fullLabel: `BATAS LOLOS BABAK ADUAN (${h2h} BESAR)`,
          subLabel: `Lolos ke Bagan Aduan ${h2h} Besar`
        };
      }
      return { size: 0, label: '', fullLabel: '', subLabel: '' };
    }

    // BABAK PENYARINGAN BERTINGKAT (ELIM_32, ELIM_16, dst):
    if (activeSession.startsWith('ELIM_')) {
      const currentStageSize = parseInt(activeSession.replace('ELIM_', ''));
      const stageIndex = rawStages.indexOf(currentStageSize);
      
      // Jika masih ada babak penyaringan berikutnya (contoh dari 32 lanjut ke 16)
      if (stageIndex !== -1 && stageIndex < rawStages.length - 1) {
        const nextStage = rawStages[stageIndex + 1];
        return {
          size: nextStage,
          label: `${nextStage} BESAR`,
          fullLabel: `BATAS LOLOS PENYARINGAN (${nextStage} BESAR)`,
          subLabel: `Lolos ke Babak Penyaringan ${nextStage} Besar`
        };
      }
      
      // Jika sudah di babak penyaringan terkecil, tahap berikutnya adalah babak Aduan (H2H)
      if (h2h > 0) {
        return {
          size: h2h,
          label: `${h2h} BESAR`,
          fullLabel: `BATAS LOLOS BABAK ADUAN (${h2h} BESAR)`,
          subLabel: `Lolos ke Bagan Aduan ${h2h} Besar`
        };
      }
    }

    return {
      size: h2h,
      label: h2h > 0 ? `${h2h} BESAR` : '',
      fullLabel: h2h > 0 ? `BATAS LOLOS BABAK ADUAN (${h2h} BESAR)` : '',
      subLabel: ''
    };
  }, [config, activeSession, matches]);

  const eliminationSize = currentCutoffInfo.size;

  const leaderBoard = useMemo(() => {
    const archersList = state.archers || [];
    const scoresList = state.scores || [];
    const data = archersList
      .filter(a => a.category === filterCategory)
      .map(archer => {
        const scores = scoresList.filter(s => s.archerId === archer.id && s.sessionId === activeSession && !s.isDeleted);
        const total = scores.reduce((acc, curr) => acc + curr.total, 0);
        
        const manualSixes = scores.reduce((acc, curr) => acc + (curr.count6 || 0), 0);
        const manualFives = scores.reduce((acc, curr) => acc + (curr.count5 || 0), 0);
        
        const allArrows = scores.flatMap(s => s.arrows || []).filter(v => v !== -1);
        let arrowSixes = 0;
        let arrowFives = 0;
        if (isSmallTarget) {
          arrowSixes = allArrows.filter(v => v === 2).length;
          arrowFives = allArrows.filter(v => v === 1).length;
        } else if (isSixRing) {
          arrowSixes = allArrows.filter(v => v === 6).length;
          arrowFives = allArrows.filter(v => v === 5).length;
        } else if (isFiveRing) {
          arrowSixes = allArrows.filter(v => v === 5).length;
          arrowFives = allArrows.filter(v => v === 4).length;
        } else {
          arrowSixes = allArrows.filter(v => v === 'X' || v === 10 || v === 6).length;
          arrowFives = allArrows.filter(v => v === 9 || v === 5).length;
        }
        
        const hasManual = scores.some(s => s.count6 !== undefined);
        const sixes = hasManual ? manualSixes : arrowSixes;
        const fives = hasManual ? manualFives : arrowFives;
        
        // Map scores for each end
        const endScores = Array.from({ length: config?.ends || 0 }).map((_, i) => {
          const s = scores.find(sc => sc.endIndex === i && sc.sessionId === activeSession);
          return s ? s.total : null;
        });
        
        return { ...archer, total, sixes, fives, endScores };
      })
      .filter(a => activeSession === 'QUAL' || a.total > 0)
      .sort((a, b) => {
        if (b.total !== a.total) return b.total - a.total;
        if (b.sixes !== a.sixes) return b.sixes - a.sixes;
        return b.fives - a.fives;
      });

    return data.map((item, idx, arr) => {
      const isTie = arr.some((other, oIdx) => 
        oIdx !== idx && other.total === item.total && other.sixes === item.sixes && other.fives === item.fives
      );
      
      let tieLabel = "";
      let displayRank = idx + 1;

      if (isTie) {
        const tieGroup = arr.filter(o => o.total === item.total && o.sixes === item.sixes && o.fives === item.fives);
        const firstInTie = arr.findIndex(o => o.total === item.total && o.sixes === item.sixes && o.fives === item.fives);
        const posInTie = tieGroup.findIndex(o => o.id === item.id);
        tieLabel = String.fromCharCode(65 + posInTie);
        displayRank = firstInTie + 1;
      }
      
      return { ...item, tieLabel, displayRank, labelSix, labelFive };
    });
  }, [state, filterCategory, activeSession, config, isSmallTarget, labelSix, labelFive]);

  const filteredLeaderBoard = useMemo(() => {
    if (!searchTerm) return leaderBoard;
    const search = searchTerm.toLowerCase();
    return leaderBoard.filter(a => 
      (a.name || '').toLowerCase().includes(search) || 
      (a.club || '').toLowerCase().includes(search) ||
      (a.region || '').toLowerCase().includes(search) ||
      (String(a.targetNo || '') + String(a.position || '')).toLowerCase().includes(search)
    );
  }, [leaderBoard, searchTerm]);

  const displayedLeaderBoard = useMemo(() => {
    if (showQualifiedOnly && eliminationSize > 0) {
      return filteredLeaderBoard.filter((_, idx) => (idx + 1) <= eliminationSize);
    }
    return filteredLeaderBoard;
  }, [filteredLeaderBoard, showQualifiedOnly, eliminationSize]);

  const paginatedLeaderBoard = useMemo(() => {
    if (pageRange === 'ALL' || searchTerm.trim() !== '') {
      return displayedLeaderBoard;
    }
    const pageIdx = typeof pageRange === 'number' ? pageRange : 0;
    const start = pageIdx * pageSize;
    return displayedLeaderBoard.slice(start, start + pageSize);
  }, [displayedLeaderBoard, pageRange, searchTerm]);

  const hasVideoSponsors = useMemo(() => 
    (settings.sponsorships || []).some(s => s.videoUrl), 
    [settings.sponsorships]
  );

  return (
    <div className={`fixed inset-0 z-[100] flex flex-col font-sans transition-colors duration-1000 ${isTVMode ? 'bg-[#0F172A]' : 'bg-[#F8F9FB] text-slate-900'}`}>
      {/* Header */}
      {isTVMode ? (
        <div className="bg-slate-900/50 backdrop-blur-md border-b border-white/5 py-4 shadow-2xl px-3 sm:px-6 lg:px-10 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 shrink-0 transition-all duration-700">
          <div className="flex items-center gap-2 sm:gap-5 min-w-0">
            <div className="flex items-center gap-2 sm:gap-4 min-w-0">
              <div className="bg-white p-2 rounded-xl shrink-0">
                <ArcusLogo className="w-7 h-7 sm:w-10 sm:h-10 transition-transform duration-700" />
              </div>
              <div className="min-w-0">
                <h1 className="text-sm sm:text-2xl font-black font-oswald uppercase italic tracking-tighter leading-none whitespace-nowrap text-white">
                  ARCUS DIGITAL DISPLAY
                </h1>
                <p className="text-[9px] font-black text-emerald-500 uppercase tracking-[0.3em] mt-1 flex items-center gap-2">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                  REALTIME UPDATING • {getCategoryDisplayName(filterCategory, settings.categoryConfigs)}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <SponsorMatras />
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setIsTVMode(false)}
                className="flex items-center gap-3 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all active:scale-95 bg-white text-slate-900 hover:bg-slate-100"
              >
                <Monitor className="w-4 h-4" />
                <span>Close TV Mode</span>
              </button>
              <button 
                onClick={() => setIsPaused(!isPaused)}
                className={`p-3 rounded-2xl transition-all active:scale-95 ${isPaused ? 'bg-arcus-red text-white shadow-lg shadow-red-500/20' : 'bg-white/10 text-white hover:bg-white/20'}`}
              >
                {isPaused ? <Play className="w-5 h-5" /> : <Pause className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white border-b border-slate-200/80 shadow-xs shrink-0">
          <div className="max-w-6xl mx-auto px-3 sm:px-6 pt-3 pb-3 space-y-3">
            {/* Row 1: Event Identity + Actions */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-arcus-red text-white flex items-center justify-center shadow-sm shadow-arcus-red/20 shrink-0">
                  <Trophy className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <h1 className="text-xs sm:text-base font-black font-oswald uppercase italic tracking-tight text-slate-900 truncate leading-tight">
                    {settings.tournamentName || 'LIVE SCOREBOARD'}
                  </h1>
                  <p className="text-[9px] sm:text-[10px] font-black text-amber-600 uppercase tracking-[0.2em] flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    REAL-TIME MONITOR
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                {onViewMedalStandings && (
                  <button
                    type="button"
                    onClick={onViewMedalStandings}
                    className="px-2.5 sm:px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-amber-400 rounded-xl text-[9px] sm:text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 shadow-xs transition-all active:scale-95"
                    title="Buka Klasemen Medali Daerah / Klub"
                  >
                    <Medal className="w-3.5 h-3.5 shrink-0" />
                    <span className="hidden xs:inline">Medali</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={onBack}
                  className="px-3 sm:px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 rounded-xl text-[9px] sm:text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 transition-all active:scale-95"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Tutup</span>
                </button>
              </div>
            </div>

            {/* Row 2: 50/50 Prominent Mode Buttons */}
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setActiveTab('KUALIFIKASI')}
                className={`py-2.5 sm:py-3 px-4 rounded-xl border-2 text-[11px] sm:text-xs font-black uppercase tracking-[0.15em] flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${
                  activeTab === 'KUALIFIKASI'
                    ? 'bg-arcus-red border-arcus-red text-white shadow-md shadow-arcus-red/20'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Trophy className={`w-4 h-4 ${activeTab === 'KUALIFIKASI' ? 'text-amber-200' : 'text-arcus-red'}`} />
                <span>RANKING</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('ELIMINASI')}
                className={`py-2.5 sm:py-3 px-4 rounded-xl border-2 text-[11px] sm:text-xs font-black uppercase tracking-[0.15em] flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${
                  activeTab === 'ELIMINASI'
                    ? 'bg-arcus-red border-arcus-red text-white shadow-md shadow-arcus-red/20'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Swords className={`w-4 h-4 ${activeTab === 'ELIMINASI' ? 'text-amber-200' : 'text-amber-500'}`} />
                <span>ADUAN</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div 
        ref={scrollContainerRef}
        className={`flex-1 overflow-auto custom-scrollbar ${isTVMode ? 'bg-[#0F172A] p-0' : 'bg-[#F8F9FB] p-2.5 sm:p-5'}`}
      >
        <div className={`${isTVMode ? 'w-full' : 'w-full max-w-6xl mx-auto'}`}>
           <div className={isTVMode && hasVideoSponsors ? "grid grid-cols-1 lg:grid-cols-2 h-full" : ""}>
              {/* Score Side */}
              <div className={isTVMode && hasVideoSponsors ? "h-full border-r border-white/5 overflow-auto custom-scrollbar" : ""}>
                {!isTVMode ? (
                  <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden">
                    {/* Scoreboard Card Header & Filters */}
                    <div className="p-3.5 sm:p-5 border-b border-slate-100 space-y-3 bg-white">
                      {/* Title Row + LIVE + QUAL/ELIM + Search Toggle */}
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500 shrink-0" />
                            <h2 className="text-base sm:text-xl font-black font-oswald uppercase italic tracking-tight text-slate-900 leading-none">
                              {activeTab === 'KUALIFIKASI' ? 'LIVE SCORE' : 'BAGAN ADUAN'}
                            </h2>
                          </div>
                          <p className="text-[10px] sm:text-xs font-black uppercase tracking-wider text-amber-600 mt-1 truncate">
                            {getCategoryDisplayName(filterCategory, settings.categoryConfigs)}
                          </p>
                        </div>

                        <div className="flex flex-col items-end gap-1.5 shrink-0">
                          <div className="flex items-center gap-1.5">
                            {activeTab === 'KUALIFIKASI' && (
                              <button
                                type="button"
                                onClick={() => {
                                  const next = !showSearch;
                                  setShowSearch(next);
                                  if (next) {
                                    setTimeout(() => searchInputRef.current?.focus(), 60);
                                  }
                                }}
                                className={`px-2.5 py-1 rounded-lg border text-[9px] font-black uppercase tracking-wider flex items-center gap-1 transition-all ${
                                  showSearch || searchTerm
                                    ? 'bg-slate-900 border-slate-900 text-white'
                                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                                }`}
                                title="Cari Pemanah"
                              >
                                <Search className="w-3 h-3" />
                                <span>Cari</span>
                              </button>
                            )}
                            <span className="px-2.5 py-1 rounded-lg bg-red-50 border border-red-200 text-arcus-red text-[9px] font-black uppercase tracking-widest flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-arcus-red animate-pulse" />
                              LIVE
                            </span>
                          </div>

                          {/* Session / Stage Pill Toggle (QUAL / ELIM) */}
                          {activeTab === 'KUALIFIKASI' && availableSessions.length > 1 && (
                            <div className="flex items-center bg-slate-100 p-0.5 rounded-xl border border-slate-200">
                              {availableSessions.map(sess => (
                                <button
                                  key={sess}
                                  type="button"
                                  onClick={() => setActiveSession(sess)}
                                  className={`px-2.5 py-1 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all ${
                                    activeSession === sess
                                      ? 'bg-slate-900 text-white shadow-2xs'
                                      : 'text-slate-600 hover:text-slate-900'
                                  }`}
                                >
                                  {sess === 'QUAL' ? 'QUAL' : (sess || '').replace('ELIM_', 'TOP ')}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Collapsible Search Input */}
                      {activeTab === 'KUALIFIKASI' && (showSearch || searchTerm.trim() !== '') && (
                        <div className="relative animate-in fade-in slide-in-from-top-1 duration-200">
                          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                          <input
                            ref={searchInputRef}
                            type="text"
                            placeholder="Cari nama pemanah, klub, daerah, atau bantalan..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-9 pr-9 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900 outline-none focus:bg-white focus:border-arcus-red transition-all"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              if (searchTerm) {
                                setSearchTerm('');
                              } else {
                                setShowSearch(false);
                              }
                            }}
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1"
                            title={searchTerm ? 'Hapus pencarian' : 'Tutup pencarian'}
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}

                      {/* Horizontal Category Pills */}
                      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-0.5">
                        {eventCategories.map(cat => (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => {
                              setFilterCategory(cat);
                              setActiveSession('QUAL');
                            }}
                            className={`px-3.5 py-2 rounded-xl text-[10px] sm:text-xs font-black uppercase tracking-wider whitespace-nowrap border-2 transition-all shrink-0 ${
                              filterCategory === cat
                                ? 'bg-arcus-red border-arcus-red text-white shadow-sm shadow-arcus-red/20'
                                : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-white'
                            }`}
                          >
                            {getCategoryDisplayName(cat, settings.categoryConfigs)}
                          </button>
                        ))}
                      </div>

                      {/* Rank Focus & Pagination Filter Pills */}
                      {activeTab === 'KUALIFIKASI' && (
                        <div className="flex items-center justify-between gap-2 pt-0.5">
                          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar flex-1 py-0.5">
                            <button
                              type="button"
                              onClick={() => {
                                setShowQualifiedOnly(false);
                                setPageRange('ALL');
                              }}
                              className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider whitespace-nowrap border transition-all shrink-0 ${
                                !showQualifiedOnly && pageRange === 'ALL'
                                  ? 'bg-amber-400 border-amber-500 text-slate-950 shadow-2xs'
                                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                              }`}
                            >
                              Semua Rank
                            </button>

                            {eliminationSize > 0 && (
                              <button
                                type="button"
                                onClick={() => {
                                  setShowQualifiedOnly(true);
                                  setPageRange('ALL');
                                }}
                                className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider whitespace-nowrap border transition-all shrink-0 flex items-center gap-1 ${
                                  showQualifiedOnly
                                    ? 'bg-emerald-600 border-emerald-700 text-white shadow-2xs'
                                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-emerald-300 hover:bg-emerald-50/50'
                                }`}
                              >
                                <Trophy className={`w-3 h-3 ${showQualifiedOnly ? 'text-amber-300' : 'text-emerald-600'}`} />
                                <span>Fokus {eliminationSize} Besar</span>
                              </button>
                            )}

                            {filteredLeaderBoard.length > 25 && !showQualifiedOnly && Array.from({ length: Math.ceil(filteredLeaderBoard.length / pageSize) }).map((_, pIdx) => {
                              const startRank = pIdx * pageSize + 1;
                              const endRank = Math.min((pIdx + 1) * pageSize, filteredLeaderBoard.length);
                              const isSelected = pageRange === pIdx;
                              return (
                                <button
                                  key={pIdx}
                                  type="button"
                                  onClick={() => {
                                    setShowQualifiedOnly(false);
                                    setPageRange(pIdx);
                                  }}
                                  className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider whitespace-nowrap border transition-all shrink-0 ${
                                    isSelected
                                      ? 'bg-slate-900 border-slate-900 text-white shadow-2xs'
                                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                                  }`}
                                >
                                  Rank {startRank}–{endRank}
                                </button>
                              );
                            })}
                          </div>

                          <span className="hidden sm:inline-block text-[10px] font-black text-slate-500 uppercase tracking-wider shrink-0">
                            {displayedLeaderBoard.length} Pemanah
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Card Body: Ranking List OR Aduan */}
                    {activeTab === 'KUALIFIKASI' ? (
                      <div className="divide-y divide-slate-100">
                        {paginatedLeaderBoard.map((row, idx) => {
                          const actualRankIdx = (pageRange === 'ALL' || searchTerm.trim() !== '' ? 0 : (pageRange as number) * pageSize) + idx;
                          const isLastQualified = eliminationSize > 0 && (actualRankIdx + 1) === eliminationSize;
                          const isQualified = eliminationSize > 0 && (actualRankIdx + 1) <= eliminationSize;
                          const isExpanded = expandedRowId === row.id;
                          const catLabel = getCategoryDisplayName(filterCategory, settings.categoryConfigs);

                          return (
                            <React.Fragment key={row.id}>
                              <div
                                onClick={() => setExpandedRowId(isExpanded ? null : row.id)}
                                className={`cursor-pointer transition-colors px-3.5 sm:px-5 py-3 sm:py-3.5 ${
                                  isQualified ? 'bg-emerald-50/20 hover:bg-emerald-50/40' : 'bg-white hover:bg-slate-50/80'
                                }`}
                              >
                                <div className="flex items-start gap-3 sm:gap-4">
                                  {/* Left Rank Box */}
                                  <div className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center font-black font-oswald text-sm sm:text-base shrink-0 shadow-xs mt-0.5 ${
                                    actualRankIdx === 0
                                      ? 'bg-gradient-to-br from-amber-300 to-yellow-500 text-amber-950'
                                      : actualRankIdx === 1
                                        ? 'bg-gradient-to-br from-slate-200 to-zinc-400 text-slate-900'
                                        : actualRankIdx === 2
                                          ? 'bg-gradient-to-br from-amber-600 to-amber-700 text-white'
                                          : isQualified
                                            ? 'bg-emerald-600 text-white'
                                            : 'bg-slate-100 text-slate-600'
                                  }`}>
                                    {row.displayRank || (actualRankIdx + 1)}{row.tieLabel || ''}
                                  </div>

                                  {/* Center Multi-line Info */}
                                  <div className="flex-1 min-w-0 space-y-1.5">
                                    {/* Line 1: Name + Target Pill + Qualified Icon */}
                                    <div className="flex items-center gap-1.5 flex-wrap">
                                      <span className="text-xs sm:text-sm font-black uppercase tracking-tight text-slate-900 truncate max-w-full">
                                        {row.name}
                                      </span>
                                      {row.targetNo > 0 && (
                                        <span className="px-2 py-0.5 rounded-full bg-slate-900 text-white text-[9px] sm:text-[10px] font-black font-oswald tracking-wider shrink-0">
                                          {row.targetNo}{row.position || ''}
                                        </span>
                                      )}
                                      {isQualified && (
                                        <span className="px-1.5 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[8px] font-black uppercase tracking-wider flex items-center gap-0.5 shrink-0">
                                          <Check className="w-2.5 h-2.5 stroke-[3]" /> QUAL
                                        </span>
                                      )}
                                    </div>

                                    {/* Line 2: Club / Region + Category Tag + Countback Pills */}
                                    <div className="flex items-center gap-1.5 flex-wrap">
                                      <span className="text-[10px] sm:text-[11px] font-bold text-slate-500 uppercase truncate max-w-[160px] sm:max-w-xs">
                                        {row.club || '-'}{row.region ? ` • ${row.region}` : ''}
                                      </span>
                                      <span className="px-1.5 py-0.5 rounded border border-red-200 bg-red-50/60 text-arcus-red text-[8px] font-black uppercase tracking-wider shrink-0">
                                        {catLabel}
                                      </span>
                                      <span className="px-1.5 py-0.5 rounded bg-amber-50 border border-amber-200/80 text-amber-800 text-[9px] font-black font-oswald shrink-0" title={labelSix}>
                                        {labelSix}:{row.sixes}
                                      </span>
                                      <span className="px-1.5 py-0.5 rounded bg-blue-50 border border-blue-200/80 text-blue-700 text-[9px] font-black font-oswald shrink-0" title={labelFive}>
                                        {labelFive}:{row.fives}
                                      </span>
                                    </div>

                                    {/* Line 3: Inline End-by-End Mini Score Chips */}
                                    {row.endScores && row.endScores.length > 0 && (
                                      <div className="flex items-center gap-1 sm:gap-1.5 flex-wrap pt-0.5">
                                        {row.endScores.map((score, sIdx) => (
                                          <div
                                            key={sIdx}
                                            className={`min-w-[1.65rem] sm:min-w-[2rem] px-1.5 py-0.5 sm:py-1 rounded-md text-center font-oswald font-black text-[10px] sm:text-xs leading-tight transition-all ${
                                              score !== null
                                                ? 'bg-slate-900 text-white shadow-2xs'
                                                : 'bg-slate-100 text-slate-400 border border-slate-200/60'
                                            }`}
                                            title={`Rambahan ${sIdx + 1}: ${score !== null ? score : 'Belum diisi'}`}
                                          >
                                            {score !== null ? score : '-'}
                                          </div>
                                        ))}
                                      </div>
                                    )}

                                    {/* Optional Expanded Per-Arrow Breakdown */}
                                    {isExpanded && (
                                      <div className="mt-2 pt-2 border-t border-slate-200/80 flex flex-wrap items-center gap-1.5 text-[10px]">
                                        <span className="text-[8.5px] font-black uppercase tracking-wider text-slate-400 mr-1">Detail Rambahan:</span>
                                        {row.endScores && row.endScores.length > 0 ? (
                                          row.endScores.map((score, sIdx) => (
                                            <span key={sIdx} className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-700 font-bold font-oswald">
                                              R{sIdx + 1}: <strong className="text-slate-950">{score !== null ? score : '-'}</strong>
                                            </span>
                                          ))
                                        ) : (
                                          <span className="text-slate-400 italic">Belum ada data rambahan</span>
                                        )}
                                      </div>
                                    )}
                                  </div>

                                  {/* Right Total Score + PTS */}
                                  <div className="text-right shrink-0 pl-1">
                                    <div className="text-xl sm:text-2xl font-black font-oswald italic text-slate-900 leading-none tabular-nums">
                                      {row.total}
                                    </div>
                                    <div className="text-[8px] sm:text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">
                                      PTS
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Cutoff Line */}
                              {isLastQualified && !showQualifiedOnly && (
                                <div className="bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 text-white py-1.5 px-4 text-center flex items-center justify-center gap-2 shadow-2xs">
                                  <Trophy className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                                  <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] font-oswald italic">
                                    {currentCutoffInfo.fullLabel}
                                  </span>
                                </div>
                              )}
                            </React.Fragment>
                          );
                        })}

                        {filteredLeaderBoard.length === 0 && (
                          <div className="py-20 sm:py-32 text-center px-4">
                            <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-slate-200">
                              <Monitor className="w-8 h-8 text-slate-400" />
                            </div>
                            <p className="text-base sm:text-xl font-black uppercase font-oswald italic tracking-[0.25em] text-slate-400">
                              {searchTerm ? 'Pemanah Tidak Ditemukan' : 'Menunggu Data Skor'}
                            </p>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="p-3.5 sm:p-6">
                        {matches.length > 0 && (
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-3 mb-4">
                            <div className="flex flex-col">
                              <h3 className="text-base sm:text-lg font-black font-oswald uppercase italic text-slate-900 tracking-tight">Format Bagan Aduan</h3>
                              <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest leading-none mt-1">Geser horizontal untuk menjelajahi babak eliminasi</p>
                            </div>
                            <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200 shrink-0 self-start sm:self-center">
                              <button 
                                type="button"
                                onClick={() => setElimDisplayMode('BRACKET')} 
                                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${elimDisplayMode === 'BRACKET' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-700 hover:text-slate-900'}`}
                              >
                                <Swords className="w-3.5 h-3.5 text-arcus-red" />
                                Bagan (Bracket)
                              </button>
                              <button 
                                type="button"
                                onClick={() => setElimDisplayMode('CARDS')} 
                                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${elimDisplayMode === 'CARDS' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-700 hover:text-slate-900'}`}
                              >
                                <LayoutList className="w-3.5 h-3.5 text-blue-500" />
                                Daftar Match
                              </button>
                            </div>
                          </div>
                        )}
                        {matches.length === 0 ? (
                          <div className="py-16 sm:py-28 rounded-2xl border-2 border-dashed border-slate-200 text-center flex flex-col items-center justify-center space-y-4">
                            <Swords className="w-12 h-12 sm:w-16 sm:h-16 text-slate-200" />
                            <p className="text-lg sm:text-xl font-black uppercase text-slate-500 tracking-[0.25em] font-oswald italic">Bagan aduan belum tersedia</p>
                          </div>
                        ) : elimDisplayMode === 'BRACKET' ? (
                          <div className="flex gap-12 overflow-x-auto pb-8 pt-2 px-1 no-scrollbar scroll-smooth">
                            {roundsData.map((round, rIndex) => (
                              <div key={round.round} className="flex flex-col gap-8 min-w-[310px]">
                                <div className="text-center">
                                  <span className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] italic border shadow-md inline-block ${round.round === 1 ? 'bg-orange-600 border-orange-400 text-white' : 'bg-slate-950 border-purple-500 text-white'}`}>
                                    {round.label}
                                  </span>
                                </div>
                                <div className="flex flex-col h-full justify-around gap-8 min-h-[420px]">
                                  {round.matches.map((match) => {
                                    const archerA = resolveBracketArcher(match.archerAId, match.seedRankA, match);
                                    const archerB = resolveBracketArcher(match.archerBId, match.seedRankB, match);
                                    const isTied = match.archerAId && match.archerBId && match.scoreA === match.scoreB && (match.scoreA > 0 || match.scoreB > 0);
                                    const hasShootOffRecord = match.isShootOff || match.shootOffA !== undefined || match.shootOffB !== undefined;

                                    return (
                                      <div key={match.id} className="relative group">
                                        <div className={`bg-white rounded-[2rem] border-2 overflow-hidden shadow-sm hover:shadow-xl transition-all ${
                                          isTied && !match.winnerId 
                                            ? 'border-amber-500 ring-4 ring-amber-400/40 shadow-amber-500/20 animate-pulse' 
                                            : match.winnerId 
                                              ? 'border-purple-200 ring-4 ring-purple-50' 
                                              : 'border-slate-100'
                                        }`}>
                                          <div className={`px-5 py-2.5 border-b flex justify-between items-center text-[9px] font-black uppercase tracking-widest ${
                                            isTied && !match.winnerId
                                              ? 'bg-amber-500 text-slate-950 font-black'
                                              : hasShootOffRecord
                                                ? 'bg-purple-900 text-white'
                                                : 'bg-slate-50 text-slate-700 border-slate-100'
                                          }`}>
                                            <div className="flex items-center gap-1.5">
                                              <span>Match #{match.matchNo}</span>
                                              {hasShootOffRecord && (
                                                <span className="px-1.5 py-0.5 bg-yellow-400 text-slate-950 rounded text-[7px] font-black uppercase">SHOOT-OFF</span>
                                              )}
                                            </div>
                                            {isTied && !match.winnerId ? (
                                              <span className="flex items-center gap-1 text-slate-950 font-black animate-bounce">
                                                <AlertTriangle className="w-3 h-3 text-red-600 fill-current" /> SHOOT-OFF!
                                              </span>
                                            ) : match.winnerId ? (
                                              <span className="text-emerald-400 flex items-center gap-1">
                                                <Medal className="w-3 h-3" /> SELESAI
                                              </span>
                                            ) : (
                                              <span>ROUND {match.round}</span>
                                            )}
                                          </div>
                                          {hasShootOffRecord && (
                                            <div className="bg-amber-50/80 px-4 py-2 border-b border-amber-200/80 flex items-center justify-between text-[8px] font-black uppercase">
                                              <div className="text-slate-600">
                                                <span className="opacity-60">Regulasi: </span>
                                                <span className="font-bold text-slate-900">{match.scoreA} - {match.scoreB}</span>
                                              </div>
                                              <div className="text-amber-900 bg-amber-200/90 px-2 py-0.5 rounded font-black">
                                                S.O: {match.shootOffA ?? '-'}{match.shootOffClosestA ? ' (X)' : ''} vs {match.shootOffB ?? '-'}{match.shootOffClosestB ? ' (X)' : ''}
                                              </div>
                                            </div>
                                          )}
                                          <div className={`p-5 flex items-center justify-between gap-3 border-b ${match.winnerId === match.archerAId ? 'bg-purple-50/30' : ''}`}>
                                            <div className="flex items-center gap-3 flex-1 min-w-0">
                                              <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-black ${match.winnerId === match.archerAId ? 'bg-purple-600 text-white shadow-md' : 'bg-slate-100 text-slate-700'}`}>
                                                {match.winnerId === match.archerAId ? <Check className="w-4 h-4" /> : match.seedRankA ? `#${match.seedRankA}` : 'A'}
                                              </div>
                                              <div className="min-w-0">
                                                <div className="flex items-center gap-1.5">
                                                  <span className={`font-black uppercase font-oswald text-xs sm:text-sm italic block truncate leading-tight ${match.winnerId === match.archerAId ? 'text-purple-700' : archerA ? 'text-slate-900' : 'text-slate-400'}`}>
                                                    {archerA?.name || (match.seedRankA ? `Slot Peringkat #${match.seedRankA}` : 'BYE')}
                                                  </span>
                                                  {archerA && match.seedRankA && (
                                                    <span className="px-1.5 py-0.5 bg-purple-100 text-purple-800 rounded text-[7px] font-black shrink-0">#{match.seedRankA}</span>
                                                  )}
                                                  {match.shootOffA !== undefined && (
                                                    <span className="px-1.5 py-0.5 bg-amber-100 border border-amber-300 text-amber-900 rounded text-[7px] font-black shrink-0">
                                                      SO: {match.shootOffA}{match.shootOffClosestA ? '★' : ''}
                                                    </span>
                                                  )}
                                                </div>
                                                <span className="text-[9px] sm:text-[10px] font-semibold text-slate-600 uppercase tracking-wider mt-1 block truncate">
                                                  {archerA ? `${archerA.club || '-'} ${archerA.targetNo ? `(Bantalan ${archerA.targetNo}${archerA.position || ''})` : ''}` : match.seedRankA ? `Menunggu peringkat #${match.seedRankA}` : '-'}
                                                </span>
                                              </div>
                                            </div>
                                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl font-black font-oswald border shadow-inner ${
                                              isTied && !match.winnerId ? 'bg-amber-50 border-amber-300 text-amber-800' : match.scoreA > match.scoreB ? 'bg-emerald-50 border-emerald-100 text-emerald-700' : 'bg-white border-slate-100 text-slate-900'
                                            }`}>
                                              {match.scoreA}
                                            </div>
                                          </div>
                                          <div className={`p-5 flex items-center justify-between gap-3 ${match.winnerId === match.archerBId ? 'bg-purple-50/30' : ''}`}>
                                            <div className="flex items-center gap-3 flex-1 min-w-0">
                                              <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-black ${match.winnerId === match.archerBId ? 'bg-purple-600 text-white shadow-md' : 'bg-slate-100 text-slate-700'}`}>
                                                {match.winnerId === match.archerBId ? <Check className="w-4 h-4" /> : match.seedRankB ? `#${match.seedRankB}` : 'B'}
                                              </div>
                                              <div className="min-w-0">
                                                <div className="flex items-center gap-1.5">
                                                  <span className={`font-black uppercase font-oswald text-xs sm:text-sm italic block truncate leading-tight ${match.winnerId === match.archerBId ? 'text-purple-700' : archerB ? 'text-slate-900' : 'text-slate-400'}`}>
                                                    {archerB?.name || (match.seedRankB ? `Slot Peringkat #${match.seedRankB}` : 'BYE')}
                                                  </span>
                                                  {archerB && match.seedRankB && (
                                                    <span className="px-1.5 py-0.5 bg-purple-100 text-purple-800 rounded text-[7px] font-black shrink-0">#{match.seedRankB}</span>
                                                  )}
                                                  {match.shootOffB !== undefined && (
                                                    <span className="px-1.5 py-0.5 bg-amber-100 border border-amber-300 text-amber-900 rounded text-[7px] font-black shrink-0">
                                                      SO: {match.shootOffB}{match.shootOffClosestB ? '★' : ''}
                                                    </span>
                                                  )}
                                                </div>
                                                <span className="text-[9px] sm:text-[10px] font-semibold text-slate-600 uppercase tracking-wider mt-1 block truncate">
                                                  {archerB ? `${archerB.club || '-'} ${archerB.targetNo ? `(Bantalan ${archerB.targetNo}${archerB.position || ''})` : ''}` : match.seedRankB ? `Menunggu peringkat #${match.seedRankB}` : '-'}
                                                </span>
                                              </div>
                                            </div>
                                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl font-black font-oswald border shadow-inner ${
                                              isTied && !match.winnerId ? 'bg-amber-50 border-amber-300 text-amber-800' : match.scoreB > match.scoreA ? 'bg-emerald-50 border-emerald-100 text-emerald-700' : 'bg-white border-slate-100 text-slate-900'
                                            }`}>
                                              {match.scoreB}
                                            </div>
                                          </div>
                                        </div>
                                        {rIndex < roundsData.length - 1 && round.round !== 1 && (
                                          <div className="absolute top-1/2 -right-12 w-12 h-[2px] bg-slate-200 pointer-events-none"></div>
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-8">
                            {matches.map((match) => {
                              const archerA = resolveBracketArcher(match.archerAId, match.seedRankA, match);
                              const archerB = resolveBracketArcher(match.archerBId, match.seedRankB, match);
                              const isTied = match.archerAId && match.archerBId && match.scoreA === match.scoreB && (match.scoreA > 0 || match.scoreB > 0);
                              const hasShootOffRecord = match.isShootOff || match.shootOffA !== undefined || match.shootOffB !== undefined;
                              return (
                                <div key={match.id} className={`bg-white border-slate-100 border-2 rounded-2xl sm:rounded-[2rem] flex flex-col overflow-hidden transition-all ${
                                  isTied && !match.winnerId ? 'ring-4 ring-amber-400 border-amber-500 shadow-xl shadow-amber-500/20 animate-pulse' : ''
                                }`}>
                                  <div className={`${isTied && !match.winnerId ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-slate-950 font-black' : 'bg-slate-900'} px-5 py-3 flex justify-between items-center`}>
                                    <div className="flex items-center gap-2">
                                      <span className={`rounded-full ${isTied && !match.winnerId ? 'bg-white w-2.5 h-2.5 animate-ping' : 'bg-arcus-red w-2 h-2'}`} />
                                      <span className={`font-black uppercase tracking-[0.2em] text-xs ${isTied && !match.winnerId ? 'text-slate-950' : 'text-white'}`}>
                                        Match #{match.matchNo}
                                      </span>
                                      {hasShootOffRecord && (
                                        <span className="px-2 py-0.5 bg-yellow-400 text-slate-950 rounded text-[9px] font-black uppercase">SHOOT-OFF</span>
                                      )}
                                    </div>
                                    <span className={`font-black uppercase tracking-[0.2em] font-oswald italic text-xs ${isTied && !match.winnerId ? 'text-slate-950' : 'text-arcus-sun'}`}>
                                      TOP {match.round}
                                    </span>
                                  </div>
                                  <div className="p-4 space-y-3">
                                    <div className={`flex items-center justify-between p-3 rounded-xl border-l-4 ${match.winnerId === match.archerAId ? 'bg-emerald-500/15 border-emerald-500' : 'bg-slate-50 border-slate-200'}`}>
                                      <div className="min-w-0">
                                        <p className="font-black font-oswald uppercase italic text-sm text-slate-900 truncate">{archerA?.name || (match.seedRankA ? `Slot Peringkat #${match.seedRankA}` : 'BYE')}</p>
                                        <p className="text-[10px] font-bold text-slate-500 uppercase truncate">{archerA?.club || '-'}</p>
                                      </div>
                                      <div className={`text-2xl font-black font-oswald italic ${match.winnerId === match.archerAId ? 'text-emerald-600' : 'text-slate-900'}`}>{match.scoreA}</div>
                                    </div>
                                    <div className={`flex items-center justify-between p-3 rounded-xl border-l-4 ${match.winnerId === match.archerBId ? 'bg-emerald-500/15 border-emerald-500' : 'bg-slate-50 border-slate-200'}`}>
                                      <div className="min-w-0">
                                        <p className="font-black font-oswald uppercase italic text-sm text-slate-900 truncate">{archerB?.name || (match.seedRankB ? `Slot Peringkat #${match.seedRankB}` : 'BYE')}</p>
                                        <p className="text-[10px] font-bold text-slate-500 uppercase truncate">{archerB?.club || '-'}</p>
                                      </div>
                                      <div className={`text-2xl font-black font-oswald italic ${match.winnerId === match.archerBId ? 'text-emerald-600' : 'text-slate-900'}`}>{match.scoreB}</div>
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ) : activeTab === 'KUALIFIKASI' ? (
                  <div className="bg-transparent transition-all duration-700">
                    <div className="block bg-transparent overflow-x-auto custom-scrollbar transition-all duration-700">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-800/30 text-white/80 text-[11px] font-black uppercase tracking-[0.15em] border-b border-slate-200/80">
                            <th className="py-5 text-center px-16 w-48">Rank</th>
                            <th className="py-5 text-center px-6 w-48">TGT</th>
                            <th className="px-6 py-5 w-auto">Nama &amp; Klub Pemanah</th>
                            <th className="px-4 py-5 text-center w-16">{labelSix}</th>
                            <th className="px-4 py-5 text-center w-16">{labelFive}</th>
                            <th className="py-5 text-right px-16 w-36">Total</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                          {filteredLeaderBoard.map((row, idx) => {
                            const isLastQualified = eliminationSize > 0 && (idx + 1) === eliminationSize;
                            const isQualified = eliminationSize > 0 && (idx + 1) <= eliminationSize;
                            return (
                              <React.Fragment key={row.id}>
                                <tr className="group transition-all duration-300 hover:bg-white/5">
                                  <td className="py-12 px-16">
                                    <div className={`mx-auto rounded-2xl flex items-center justify-center font-black font-oswald shadow-md w-24 h-24 text-6xl ${
                                      idx === 0 ? 'bg-gradient-to-br from-amber-300 to-yellow-500 text-amber-950' : idx === 1 ? 'bg-gradient-to-br from-slate-200 to-zinc-400 text-slate-900' : idx === 2 ? 'bg-gradient-to-br from-amber-600 to-amber-700 text-white' : 'bg-white/10 text-white/90'
                                    }`}>
                                      {row.displayRank || (idx + 1)}{row.tieLabel || ''}
                                    </div>
                                  </td>
                                  <td className="py-12 px-6 text-center">
                                    <span className="font-black font-oswald italic tracking-tighter text-7xl text-arcus-sun">
                                      {row.targetNo > 0 ? `${row.targetNo}${row.position}` : '-'}
                                    </span>
                                  </td>
                                  <td className="py-12 px-6">
                                    <div className="flex flex-col min-w-0">
                                      <div className="flex items-center gap-4 flex-wrap">
                                        <p className="font-black font-oswald italic uppercase leading-tight tracking-tight text-8xl text-white">{row.name}</p>
                                        {isQualified && <span className="bg-emerald-500 font-black text-white rounded-md uppercase tracking-wider px-6 py-3 text-base">QUAL</span>}
                                      </div>
                                      <p className="font-bold uppercase tracking-wider text-2xl text-white/70 mt-3">{row.club || '-'}</p>
                                    </div>
                                  </td>
                                  <td className="text-center py-12 px-4"><span className="font-black font-oswald text-5xl text-white/60">{row.sixes}</span></td>
                                  <td className="text-center py-12 px-4"><span className="font-black font-oswald text-5xl text-white/60">{row.fives}</span></td>
                                  <td className="text-right py-12 px-16"><span className="font-black font-oswald tabular-nums tracking-tighter italic text-[10rem] text-white animate-pulse">{row.total}</span></td>
                                </tr>
                                {isLastQualified && (
                                  <tr>
                                    <td colSpan={6} className="px-0 py-0">
                                      <div className="bg-emerald-500/10 py-4 flex items-center justify-center gap-6">
                                        <div className="h-px flex-1 ml-16 bg-emerald-500/20" />
                                        <div className="flex items-center gap-3">
                                          <Trophy className="w-5 h-5 text-emerald-500" />
                                          <span className="text-xs font-black uppercase tracking-[0.3em] italic text-emerald-500">{currentCutoffInfo.fullLabel}</span>
                                        </div>
                                        <div className="h-px flex-1 mr-16 bg-emerald-500/20" />
                                      </div>
                                    </td>
                                  </tr>
                                )}
                              </React.Fragment>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ) : (
              <div className="space-y-6">
                {!isTVMode && matches.length > 0 && (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-100 gap-4 mb-4">
                    <div className="flex flex-col">
                      <h3 className="text-lg font-black font-oswald uppercase italic text-slate-900 tracking-tight">Format Bagan Aduan</h3>
                      <p className="text-[10px] font-bold text-slate-700 uppercase tracking-widest leading-none mt-1">Gunakan geser horizontal untuk menjelajahi babak eliminasi</p>
                    </div>
                    <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-2xl border border-slate-200 shrink-0 self-start sm:self-center">
                      <button 
                        type="button"
                        onClick={() => setElimDisplayMode('BRACKET')} 
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${elimDisplayMode === 'BRACKET' ? 'bg-white shadow-md text-slate-900' : 'text-slate-700 hover:text-slate-600'}`}
                      >
                        <Swords className="w-3.5 h-3.5 text-arcus-red" />
                        Visual Bagan (Bracket)
                      </button>
                      <button 
                        type="button"
                        onClick={() => setElimDisplayMode('CARDS')} 
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${elimDisplayMode === 'CARDS' ? 'bg-white shadow-md text-slate-900' : 'text-slate-700 hover:text-slate-600'}`}
                      >
                        <LayoutList className="w-3.5 h-3.5 text-blue-500" />
                        Daftar Match (Grid)
                      </button>
                    </div>
                  </div>
                )}

                {matches.length === 0 ? (
                  <div className="col-span-full py-20 sm:py-40 rounded-[2rem] sm:rounded-[4rem] border-4 border-dashed border-slate-100 text-center flex flex-col items-center justify-center space-y-6">
                     <Swords className="w-12 h-12 sm:w-20 sm:h-20 text-slate-100" />
                     <p className="text-xl sm:text-2xl font-black uppercase text-slate-600 tracking-[0.3em] font-oswald italic">Bagan aduan belum tersedia</p>
                  </div>
                ) : (elimDisplayMode === 'BRACKET' && !isTVMode) ? (
                  <div className="flex gap-12 overflow-x-auto pb-12 pt-4 px-2 no-scrollbar scroll-smooth">
                    {roundsData.map((round, rIndex) => (
                      <div key={round.round} className="flex flex-col gap-8 min-w-[325px]">
                        <div className="text-center">
                          <span className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] italic border shadow-md inline-block ${round.round === 1 ? 'bg-orange-600 border-orange-400 text-white' : 'bg-slate-950 border-purple-500 text-white'}`}>
                            {round.label}
                          </span>
                        </div>

                        <div className="flex flex-col h-full justify-around gap-8 min-h-[450px]">
                          {round.matches.map((match) => {
                            const archerA = resolveBracketArcher(match.archerAId, match.seedRankA, match);
                            const archerB = resolveBracketArcher(match.archerBId, match.seedRankB, match);
                            const isTied = match.archerAId && match.archerBId && match.scoreA === match.scoreB && (match.scoreA > 0 || match.scoreB > 0);
                            const hasShootOffRecord = match.isShootOff || match.shootOffA !== undefined || match.shootOffB !== undefined;

                            return (
                              <div key={match.id} className="relative group">
                                <div className={`bg-white rounded-[2rem] border-2 overflow-hidden shadow-sm hover:shadow-xl transition-all ${
                                  isTied && !match.winnerId 
                                    ? 'border-amber-500 ring-4 ring-amber-400/40 shadow-amber-500/20 animate-pulse' 
                                    : match.winnerId 
                                      ? 'border-purple-200 ring-4 ring-purple-50' 
                                      : 'border-slate-100'
                                }`}>
                                  {/* Match ID Header */}
                                  <div className={`px-5 py-2.5 border-b flex justify-between items-center text-[9px] font-black uppercase tracking-widest ${
                                    isTied && !match.winnerId
                                      ? 'bg-amber-500 text-slate-950 font-black'
                                      : hasShootOffRecord
                                        ? 'bg-purple-900 text-white'
                                        : 'bg-slate-50 text-slate-700 border-slate-100'
                                  }`}>
                                    <div className="flex items-center gap-1.5">
                                      <span>Match #{match.matchNo}</span>
                                      {hasShootOffRecord && (
                                        <span className="px-1.5 py-0.5 bg-yellow-400 text-slate-950 rounded text-[7px] font-black uppercase">
                                          SHOOT-OFF
                                        </span>
                                      )}
                                    </div>
                                    {isTied && !match.winnerId ? (
                                      <span className="flex items-center gap-1 text-slate-950 font-black animate-bounce">
                                        <AlertTriangle className="w-3 h-3 text-red-600 fill-current" /> SHOOT-OFF!
                                      </span>
                                    ) : match.winnerId ? (
                                      <span className="text-emerald-400 flex items-center gap-1">
                                        <Medal className="w-3 h-3" /> SELESAI
                                      </span>
                                    ) : (
                                      <span>ROUND {match.round}</span>
                                    )}
                                  </div>

                                  {/* Display Before & After Shoot-Off in Bracket */}
                                  {hasShootOffRecord && (
                                    <div className="bg-amber-50/80 px-4 py-2 border-b border-amber-200/80 flex items-center justify-between text-[8px] font-black uppercase">
                                      <div className="text-slate-600">
                                        <span className="opacity-60">Regulasi: </span>
                                        <span className="font-bold text-slate-900">{match.scoreA} - {match.scoreB}</span>
                                      </div>
                                      <div className="text-amber-900 bg-amber-200/90 px-2 py-0.5 rounded font-black">
                                        S.O: {match.shootOffA ?? '-'}{match.shootOffClosestA ? ' (X)' : ''} vs {match.shootOffB ?? '-'}{match.shootOffClosestB ? ' (X)' : ''}
                                      </div>
                                    </div>
                                  )}

                                  {/* Slot A */}
                                  <div className={`p-5 flex items-center justify-between gap-3 border-b ${match.winnerId === match.archerAId ? 'bg-purple-50/30' : ''}`}>
                                    <div className="flex items-center gap-3 flex-1 min-w-0">
                                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-black ${match.winnerId === match.archerAId ? 'bg-purple-600 text-white shadow-md' : 'bg-slate-100 text-slate-700'}`}>
                                        {match.winnerId === match.archerAId ? <Check className="w-4 h-4" /> : match.seedRankA ? `#${match.seedRankA}` : 'A'}
                                      </div>
                                      <div className="min-w-0">
                                        <div className="flex items-center gap-1.5">
                                          <span className={`font-black uppercase font-oswald text-xs sm:text-sm italic block truncate leading-tight ${match.winnerId === match.archerAId ? 'text-purple-700' : archerA ? 'text-slate-900' : 'text-slate-400'}`}>
                                            {archerA?.name || (match.seedRankA ? `Slot Peringkat #${match.seedRankA}` : 'BYE')}
                                          </span>
                                          {archerA && match.seedRankA && (
                                            <span className="px-1.5 py-0.5 bg-purple-100 text-purple-800 rounded text-[7px] font-black shrink-0">
                                              #{match.seedRankA}
                                            </span>
                                          )}
                                          {match.shootOffA !== undefined && (
                                            <span className="px-1.5 py-0.5 bg-amber-100 border border-amber-300 text-amber-900 rounded text-[7px] font-black shrink-0">
                                              SO: {match.shootOffA}{match.shootOffClosestA ? '★' : ''}
                                            </span>
                                          )}
                                        </div>
                                        <span className="text-[9px] sm:text-[10px] font-semibold text-slate-600 uppercase tracking-wider mt-1 block truncate">
                                          {archerA ? `${archerA.club || '-'} ${archerA.targetNo ? `(Bantalan ${archerA.targetNo}${archerA.position || ''})` : ''}` : match.seedRankA ? `Menunggu peringkat #${match.seedRankA}` : '-'}
                                        </span>
                                      </div>
                                    </div>
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl font-black font-oswald border shadow-inner ${
                                      isTied && !match.winnerId 
                                        ? 'bg-amber-50 border-amber-300 text-amber-800' 
                                        : match.scoreA > match.scoreB 
                                          ? 'bg-emerald-50 border-emerald-100 text-emerald-700' 
                                          : 'bg-white border-slate-100 text-slate-900'
                                    }`}>
                                      {match.scoreA}
                                    </div>
                                  </div>

                                  {/* Slot B */}
                                  <div className={`p-5 flex items-center justify-between gap-3 ${match.winnerId === match.archerBId ? 'bg-purple-50/30' : ''}`}>
                                    <div className="flex items-center gap-3 flex-1 min-w-0">
                                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-black ${match.winnerId === match.archerBId ? 'bg-purple-600 text-white shadow-md' : 'bg-slate-100 text-slate-700'}`}>
                                        {match.winnerId === match.archerBId ? <Check className="w-4 h-4" /> : match.seedRankB ? `#${match.seedRankB}` : 'B'}
                                      </div>
                                      <div className="min-w-0">
                                        <div className="flex items-center gap-1.5">
                                          <span className={`font-black uppercase font-oswald text-xs sm:text-sm italic block truncate leading-tight ${match.winnerId === match.archerBId ? 'text-purple-700' : archerB ? 'text-slate-900' : 'text-slate-400'}`}>
                                            {archerB?.name || (match.seedRankB ? `Slot Peringkat #${match.seedRankB}` : 'BYE')}
                                          </span>
                                          {archerB && match.seedRankB && (
                                            <span className="px-1.5 py-0.5 bg-purple-100 text-purple-800 rounded text-[7px] font-black shrink-0">
                                              #{match.seedRankB}
                                            </span>
                                          )}
                                          {match.shootOffB !== undefined && (
                                            <span className="px-1.5 py-0.5 bg-amber-100 border border-amber-300 text-amber-900 rounded text-[7px] font-black shrink-0">
                                              SO: {match.shootOffB}{match.shootOffClosestB ? '★' : ''}
                                            </span>
                                          )}
                                        </div>
                                        <span className="text-[9px] sm:text-[10px] font-semibold text-slate-600 uppercase tracking-wider mt-1 block truncate">
                                          {archerB ? `${archerB.club || '-'} ${archerB.targetNo ? `(Bantalan ${archerB.targetNo}${archerB.position || ''})` : ''}` : match.seedRankB ? `Menunggu peringkat #${match.seedRankB}` : '-'}
                                        </span>
                                      </div>
                                    </div>
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl font-black font-oswald border shadow-inner ${
                                      isTied && !match.winnerId 
                                        ? 'bg-amber-50 border-amber-300 text-amber-800' 
                                        : match.scoreB > match.scoreA 
                                          ? 'bg-emerald-50 border-emerald-100 text-emerald-700' 
                                          : 'bg-white border-slate-100 text-slate-900'
                                    }`}>
                                      {match.scoreB}
                                    </div>
                                  </div>
                                </div>

                                {/* Connector Line Visualization */}
                                {rIndex < roundsData.length - 1 && round.round !== 1 && (
                                  <div className="absolute top-1/2 -right-12 w-12 h-[2px] bg-slate-200 pointer-events-none"></div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                 ) : (
                  <div className={`${isTVMode ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-2'} grid gap-4 sm:gap-10`}>
                    {matches.map((match) => {
                    const archerA = resolveBracketArcher(match.archerAId, match.seedRankA, match);
                    const archerB = resolveBracketArcher(match.archerBId, match.seedRankB, match);
                    
                    const isTied = match.archerAId && match.archerBId && match.scoreA === match.scoreB && (match.scoreA > 0 || match.scoreB > 0);
                    const hasShootOffRecord = match.isShootOff || match.shootOffA !== undefined || match.shootOffB !== undefined;
                    
                    return (
                      <div key={match.id} className={`${isTVMode ? 'bg-transparent border-white/5' : 'bg-white border-slate-100 border-2 rounded-2xl sm:rounded-[2.5rem]'} flex flex-col overflow-hidden transition-all duration-700 ${
                        isTied && !match.winnerId ? 'ring-4 ring-amber-400 border-amber-500 shadow-xl shadow-amber-500/20 animate-pulse' : ''
                      }`}>
                         <div className={`${
                           isTied && !match.winnerId 
                             ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-slate-950 font-black' 
                             : isTVMode 
                               ? 'bg-white/5' 
                               : 'bg-slate-900/80'
                         } backdrop-blur-md px-6 sm:px-10 py-3 sm:py-5 flex justify-between items-center`}>
                            <div className="flex items-center gap-3 sm:gap-4">
                                <span className={`rounded-full ${isTied && !match.winnerId ? 'bg-white w-3 h-3 animate-ping' : 'bg-arcus-red'} ${isTVMode ? 'w-3 h-3' : 'w-2 h-2'}`} />
                                <span className={`font-black uppercase tracking-[0.3em] ${
                                  isTied && !match.winnerId ? 'text-slate-950 text-xs sm:text-base font-black' : isTVMode ? 'text-white/60 text-lg' : 'text-white/90 text-[8px] sm:text-xs'
                                }`}>
                                  Match #{match.matchNo}
                                </span>
                                {hasShootOffRecord && (
                                  <span className="px-2.5 py-0.5 bg-yellow-400 text-slate-950 rounded-md text-[9px] font-black uppercase tracking-wider">
                                    SHOOT-OFF
                                  </span>
                                )}
                            </div>
                            <div className="flex items-center gap-2">
                               {isTied && !match.winnerId && (
                                 <span className="px-3 py-1 bg-white text-orange-700 rounded-full font-black text-[9px] uppercase animate-pulse">
                                   ⚠️ SKOR SERI
                                 </span>
                               )}
                               <span className={`font-black uppercase tracking-[0.3em] font-oswald italic ${
                                 isTied && !match.winnerId ? 'text-slate-950 font-black' : 'text-arcus-sun'
                               } ${isTVMode ? 'text-3xl' : 'text-[8px] sm:text-xs'}`}>TOP {match.round}</span>
                            </div>
                         </div>

                         {/* Real-time Shoot-Off Detail Bar (Before vs After) */}
                         {hasShootOffRecord && (
                            <div className={`px-6 sm:px-10 py-3 sm:py-4 flex flex-wrap items-center justify-between gap-3 border-b ${
                              isTVMode ? 'bg-amber-500/20 border-amber-500/30 text-white' : 'bg-amber-50 border-amber-200 text-amber-950'
                            }`}>
                               <div className="flex items-center gap-2">
                                  <AlertTriangle className={`w-4 h-4 ${isTVMode ? 'text-yellow-400' : 'text-amber-600'}`} />
                                  <span className="text-[10px] sm:text-xs font-black uppercase tracking-wider">
                                     Skor Regulasi (Sebelum): <span className="font-oswald text-sm sm:text-base text-purple-700">{match.scoreA} - {match.scoreB}</span>
                                  </span>
                               </div>
                               <div className="flex items-center gap-2">
                                  <span className="text-[10px] sm:text-xs font-bold uppercase">1 Panah Shoot-Off:</span>
                                  <span className="px-3 py-1 bg-amber-500 text-slate-950 rounded-lg text-xs sm:text-sm font-black font-oswald">
                                     {archerA?.name?.split(' ')[0]}: {match.shootOffA ?? '-'}{match.shootOffClosestA ? ' (★)' : ''} &nbsp;|&nbsp; {archerB?.name?.split(' ')[0]}: {match.shootOffB ?? '-'}{match.shootOffClosestB ? ' (★)' : ''}
                                  </span>
                               </div>
                            </div>
                         )}
                         
                         <div className={`${isTVMode ? 'p-0 py-10 space-y-4' : 'p-4 sm:p-10 space-y-3 sm:space-y-8'}`}>
                            {/* Archer A */}
                            <div className={`flex items-center justify-between transition-all duration-500 ${isTVMode ? 'p-8 bg-white/5 border-white/5' : 'p-3 sm:p-8 rounded-xl sm:rounded-3xl border-l-4 sm:border-l-8 shadow-sm sm:shadow-xl'} ${match.winnerId === match.archerAId ? 'bg-emerald-500/20 border-emerald-500' : !isTVMode ? 'bg-slate-50 border-slate-200' : ''}`}>
                               <div className="flex items-center gap-4 sm:gap-10">
                                  <div className={`${isTVMode ? 'w-24 h-24 text-4xl' : 'w-9 h-9 sm:w-16 sm:h-16 text-sm sm:text-2xl'} bg-slate-900 rounded-lg sm:rounded-2xl flex items-center justify-center text-white font-black font-oswald italic shadow-2xl shrink-0`}>
                                     {archerA?.targetNo || '-'}{archerA?.position || ''}
                                  </div>
                                  <div>
                                     <div className="flex items-center gap-2">
                                       <p className={`font-black font-oswald uppercase italic leading-tight tracking-tight ${isTVMode ? 'text-7xl text-white' : 'text-base sm:text-xl md:text-2xl text-slate-900'}`}>
                                         {archerA?.name || (match.seedRankA ? `Slot Peringkat #${match.seedRankA}` : 'BYE')}
                                       </p>
                                       {archerA && match.seedRankA && (
                                         <span className="px-2 py-0.5 bg-purple-100 text-purple-800 text-[10px] sm:text-xs font-black rounded uppercase">
                                           #{match.seedRankA}
                                         </span>
                                       )}
                                       {match.shootOffA !== undefined && (
                                         <span className="px-2 py-0.5 bg-amber-400 text-slate-950 text-[10px] sm:text-xs font-black rounded uppercase">
                                           SO: {match.shootOffA}{match.shootOffClosestA ? ' (X)' : ''}
                                         </span>
                                       )}
                                     </div>
                                     <p className={`font-bold uppercase tracking-wider ${isTVMode ? 'text-xl text-white/70 mt-4' : 'text-xs sm:text-sm text-slate-600 mt-1 sm:mt-2'}`}>
                                       {archerA?.club || (match.seedRankA ? `Menunggu Peringkat #${match.seedRankA}` : '-')}
                                     </p>
                                  </div>
                                </div>
                                <div className={`font-black font-oswald italic tracking-tighter tabular-nums ${isTVMode ? 'text-[10rem]' : 'text-3xl sm:text-6xl'} ${match.winnerId === match.archerAId ? 'text-emerald-500' : 'text-white/80'}`}>
                                   {match.scoreA}
                                </div>
                            </div>

                            <div className={`flex justify-center relative z-10 ${isTVMode ? '-my-10' : '-my-6'}`}>
                               <div className={`${isTVMode ? 'w-24 h-24 text-3xl' : 'w-8 h-8 sm:w-14 sm:h-14 text-xs sm:text-xl'} bg-arcus-red rounded-full flex items-center justify-center text-white font-black italic shadow-lg border-2 sm:border-4 border-white`}>VS</div>
                            </div>

                            {/* Archer B */}
                            <div className={`flex items-center justify-between transition-all duration-500 ${isTVMode ? 'p-8 bg-white/5 border-white/5' : 'p-3 sm:p-8 rounded-xl sm:rounded-3xl border-l-4 sm:border-l-8 shadow-sm sm:shadow-xl'} ${match.winnerId === match.archerBId ? 'bg-emerald-500/20 border-emerald-500' : !isTVMode ? 'bg-slate-50 border-slate-200' : ''}`}>
                               <div className="flex items-center gap-4 sm:gap-10">
                                  <div className={`${isTVMode ? 'w-24 h-24 text-4xl' : 'w-9 h-9 sm:w-16 sm:h-16 text-sm sm:text-2xl'} bg-slate-900 rounded-lg sm:rounded-2xl flex items-center justify-center text-white font-black font-oswald italic shadow-2xl shrink-0`}>
                                     {archerB?.targetNo || '-'}{archerB?.position || ''}
                                  </div>
                                  <div>
                                     <div className="flex items-center gap-2">
                                       <p className={`font-black font-oswald uppercase italic leading-tight tracking-tight ${isTVMode ? 'text-7xl text-white' : 'text-base sm:text-xl md:text-2xl text-slate-900'}`}>
                                         {archerB?.name || (match.seedRankB ? `Slot Peringkat #${match.seedRankB}` : 'BYE')}
                                       </p>
                                       {archerB && match.seedRankB && (
                                         <span className="px-2 py-0.5 bg-purple-100 text-purple-800 text-[10px] sm:text-xs font-black rounded uppercase">
                                           #{match.seedRankB}
                                         </span>
                                       )}
                                     </div>
                                     <p className={`font-bold uppercase tracking-wider ${isTVMode ? 'text-xl text-white/70 mt-4' : 'text-xs sm:text-sm text-slate-600 mt-1 sm:mt-2'}`}>
                                       {archerB?.club || (match.seedRankB ? `Menunggu Peringkat #${match.seedRankB}` : '-')}
                                     </p>
                                  </div>
                               </div>
                               <div className={`font-black font-oswald italic tracking-tighter tabular-nums ${isTVMode ? 'text-[10rem]' : 'text-3xl sm:text-6xl'} ${match.winnerId === match.archerBId ? 'text-emerald-500' : 'text-white/80'}`}>
                                  {match.scoreB}
                               </div>
                            </div>
                         </div>
                         
                         {match.winnerId && (
                           <motion.div 
                             initial={{ opacity: 0, y: 20 }}
                             animate={{ opacity: 1, y: 0 }}
                             className={`bg-emerald-500/20 text-center border-t border-emerald-500/20 ${isTVMode ? 'py-8' : 'py-4'}`}
                           >
                              <p className={`font-black text-emerald-500 uppercase tracking-[0.4em] italic flex items-center justify-center gap-6 ${isTVMode ? 'text-2xl' : 'text-xs'}`}>
                                <Medal className={isTVMode ? 'w-8 h-8' : 'w-4 h-4'} />
                                WINNER: {archersList.find(a => a.id === match.winnerId)?.name}
                              </p>
                           </motion.div>
                         )}
                      </div>
                    );
                  })}
                </div>
               )}
            </div>
           )}
        </div>
        
        {/* Video Side - Only TV Mode with Video Sponsors */}
        {isTVMode && hasVideoSponsors && (
          <div className="h-full p-10 flex flex-col">
             <div className="flex-1">
                <TVVideoSponsor sponsorships={settings.sponsorships} />
             </div>
          </div>
        )}
      </div>
    </div>
  </div>
      
      {/* Footer Info */}
      <div className={`shrink-0 flex items-center justify-between gap-3 transition-all duration-700 ${isTVMode ? 'bg-slate-950/80 backdrop-blur-xl border-t border-white/5 p-5 sm:p-7' : 'bg-white border-t border-slate-200/80 py-2 px-3 sm:py-2.5 sm:px-8'}`}>
          {!isTVMode ? (
            <div className="hidden md:flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 font-black text-[9.5px] uppercase tracking-wider">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Live Scoreboard</span>
              </div>
              <span className="text-xs font-black uppercase text-slate-800 font-oswald italic truncate max-w-xs">
                {settings.tournamentName || 'Arcus Archery System'}
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-6 sm:gap-12">
                <div className="hidden sm:flex items-center gap-4">
                    <Activity className="w-6 h-6 text-emerald-500 animate-pulse" />
                    <div>
                      <p className={`text-[10px] font-black uppercase tracking-[0.3em] leading-none ${isTVMode ? 'text-white/80' : 'text-slate-700'}`}>System Status</p>
                      <p className={`text-[10px] font-black uppercase tracking-[0.1em] mt-1.5 ${isTVMode ? 'text-white' : 'text-slate-900'}`}>Live Data Feed Optimized</p>
                    </div>
                </div>
                <div className={`flex items-center gap-5 sm:border-l sm:pl-12 ${isTVMode ? 'border-white/10' : 'border-slate-200'}`}>
                    <Clock className="w-6 h-6 text-arcus-sun" />
                    <div>
                      <p className={`text-[10px] font-black uppercase tracking-[0.3em] leading-none ${isTVMode ? 'text-white/80' : 'text-slate-700'}`}>Local Time</p>
                      <p className={`text-xl font-black font-oswald uppercase tracking-wider mt-1 tabular-nums ${isTVMode ? 'text-white' : 'text-slate-900'}`}>
                          {new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                      </p>
                    </div>
                </div>
            </div>
          )}
          <div className="flex items-center gap-6 w-full sm:w-auto justify-center sm:justify-end min-w-0">
              <FooterSponsorshipSlider tournamentName={settings.tournamentName || 'Turnamen Panahan'} sponsorships={settings.sponsorships} isTVMode={isTVMode} />
          </div>
      </div>

      {/* Floating Scroll-to-Top Button */}
      {showScrollTop && !isTVMode && (
        <button
          type="button"
          onClick={() => scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-16 right-4 sm:bottom-20 sm:right-8 z-50 px-3 py-2 bg-slate-900/90 hover:bg-slate-900 text-white rounded-full shadow-xl backdrop-blur-xs transition-all flex items-center gap-1.5 text-xs font-bold border border-white/20 active:scale-95 animate-fade-in"
          title="Kembali ke Peringkat 1 (Paling Atas)"
        >
          <ArrowUp className="w-3.5 h-3.5 text-arcus-sun" />
          <span className="text-[10px] font-black font-oswald uppercase tracking-wider pr-0.5">Ke Atas</span>
        </button>
      )}
    </div>
  );
};

export default LiveScoreboard;
