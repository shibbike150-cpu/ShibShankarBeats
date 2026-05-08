import { motion, AnimatePresence } from "motion/react";
import { Music, Sliders, Ghost, Instagram, Youtube, Twitter, Play, Pause, ShoppingCart, ArrowRight, Menu, X, Check, Mic2, Waves, Sparkles, Quote, MessageCircle, Mail } from "lucide-react";
import { useState, useEffect, useRef, type FC, type MouseEvent, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { BEATS, SERVICES, YOUTUBE_VIDEOS, TESTIMONIALS } from "@/data";
import { cn } from "@/lib/utils";

// --- Components ---

const FloatingParticles = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            x: Math.random() * 100 + "%", 
            y: Math.random() * 100 + "%",
            opacity: Math.random() * 0.3 + 0.1,
            scale: Math.random() * 0.5 + 0.5
          }}
          animate={{
            y: [null, (Math.random() * -100 - 50) + "px"],
            opacity: [null, 0],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 5
          }}
          className="absolute w-1 h-1 bg-primary rounded-full blur-[1px]"
        />
      ))}
    </div>
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      const sections = ["home", "beats", "services", "about", "contact"];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home", id: "home" },
    { name: "Beats", href: "#beats", id: "beats" },
    { name: "Videos", href: "#beats", id: "videos" },
    { name: "Services", href: "#services", id: "services" },
    { name: "About", href: "#about", id: "about" },
    { name: "Contact", href: "#contact", id: "contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-8 px-6 pointer-events-none">
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "pointer-events-auto transition-all duration-700 rounded-full border border-white/10",
          isScrolled ? "glass-dark px-2 h-16 shadow-[0_20px_50px_rgba(0,0,0,0.5)] scale-95" : "bg-black/20 backdrop-blur-sm px-8 h-20"
        )}
      >
        <div className="h-full flex items-center justify-between gap-12 md:gap-20">
          {/* Logo */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="text-xl font-black tracking-[0.4em] text-white uppercase ml-4 cursor-pointer"
          >
            S.S.<span className="text-primary truncate">B</span>
          </motion.div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center h-full relative gap-2">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className={cn(
                  "relative px-6 h-full flex items-center text-[11px] font-black uppercase tracking-[0.3em] transition-all duration-500 outline-none",
                  activeSection === link.id ? "text-primary" : "text-secondary hover:text-white"
                )}
              >
                {activeSection === link.id && (
                  <motion.div 
                    layoutId="nav-bg"
                    className="absolute inset-0 bg-white/5 rounded-full -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                {link.name}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="flex items-center gap-4">
            <Button size="sm" className="hidden lg:flex rounded-full bg-primary text-state-500 font-black h-11 px-8 text-[10px] tracking-[0.2em] uppercase hover:bg-white transition-all scale-hover hover:text-black active:scale-95 neon-glow-accent">
              WATCH NOW
            </Button>
            
            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden w-12 h-12 flex flex-col items-center justify-center gap-1.5 outline-none group"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <motion.span 
                animate={isMobileMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                className="w-7 h-[2px] bg-white block rounded-full transition-colors group-hover:bg-primary" 
              />
              <motion.span 
                animate={isMobileMenuOpen ? { opacity: 0, scale: 0.5 } : { opacity: 1, scale: 1 }}
                className="w-7 h-[2px] bg-white block rounded-full transition-colors group-hover:bg-primary" 
              />
              <motion.span 
                animate={isMobileMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                className="w-7 h-[2px] bg-white block rounded-full transition-colors group-hover:bg-primary" 
              />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="md:hidden fixed inset-0 bg-black/95 backdrop-blur-3xl z-40 flex flex-col items-center justify-center pointer-events-auto px-10"
          >
             <div className="flex flex-col items-center gap-8 text-center">
              {navLinks.map((link, i) => (
                <motion.a 
                  key={link.name} 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  href={link.href}
                  className="text-4xl font-black tracking-tighter uppercase italic hover:text-primary transition-colors outline-hidden"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </motion.a>
              ))}
              <Button size="lg" >
                <a href="https://www.youtube.com/@djsibnew" target="_blank" className="mt-8 rounded-full bg-primary text-state-500 font-black px-12 h-16 text-lg tracking-widest hover:text=black neon-glow-accent">
                WATCH NOW
                </a>
              </Button>
            </div>
            <button 
              className="absolute top-10 right-10 text-white outline-hidden" 
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X size={32} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen pt-40 pb-24 md:pt-48 md:pb-40 px-6 md:px-12 lg:px-20 flex items-center justify-center overflow-hidden">
      <FloatingParticles />
      
      {/* Decorative vertical label */}
      <div className="absolute left-10 lg:left-14 top-1/2 -translate-y-1/2 hidden lg:block z-20">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 0.4, x: 0 }}
          transition={{ duration: 1.5 }}
          className="vertical-rl rotate-180 text-[10px] tracking-[0.5em] uppercase whitespace-nowrap font-black text-white"
        >
          Platinum Certified Engineer / Producer
        </motion.div>
      </div>

      {/* Cinematic Background Layer */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[#050505]" />
        
        {/* Animated Gradient Glows */}
        <motion.div 
          animate={{ 
            scale: [1, 1.15, 1],
            opacity: [0.1, 0.25, 0.1],
            x: [0, 60, 0],
            y: [0, -40, 0]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-[10%] -right-[5%] w-[800px] h-[800px] bg-primary/15 rounded-full blur-[140px]" 
        />
        <motion.div 
          animate={{ 
            scale: [1.1, 1, 1.1],
            opacity: [0.05, 0.15, 0.05],
            x: [0, -50, 0],
            y: [0, 60, 0]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-[15%] -left-[10%] w-[1000px] h-[1000px] bg-purple-500/10 rounded-full blur-[160px]" 
        />
        
        {/* Center Spotlight */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.04)_0%,transparent_70%)]" />
      </div>

      <div className="relative z-10 w-full max-w-7xl grid md:grid-cols-2 gap-20 lg:gap-32 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: "80px" }}
            transition={{ delay: 0.5, duration: 1 }}
            className="h-[2px] bg-primary mb-12 neon-glow-accent" 
          />
          
          <h1 className="text-[54px] sm:text-[72px] md:text-[86px] lg:text-[110px] font-black mb-10 tracking-[-0.04em] leading-[0.85] uppercase drop-shadow-[0_0_40px_rgba(255,255,255,0.05)] text-white">
            SHIB<br/>
            <span className="text-white/20 italic">SHANKAR</span>
          </h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-lg md:text-2xl font-black text-primary tracking-[0.3em] uppercase mb-6 flex items-center gap-4"
          >
            <span className="w-12 h-[1px] bg-primary/40" />
            Sonic Architect
          </motion.p>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-lg md:text-xl text-secondary mb-12 max-w-xl font-light leading-relaxed"
          >
            Professional production, mixing, and mastering for the digital age. Defining the frontier of modern urban and cinematic sound.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center gap-8"
          >
            <Button size="lg" className="w-full sm:w-auto rounded-full h-20 px-16 text-[12px] font-black bg-primary text-state-500 hover:text-black tracking-[0.3em] uppercase hover:bg-white transition-all scale-hover active:scale-95 neon-glow-accent group shadow-[0_20px_50px_rgba(6,182,212,0.3)]">
              LISTEN BEATS <Play className="ml-4 w-5 h-5 fill-current group-hover:scale-110 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full h-20 px-16 text-[12px] font-black border-white/20 text-white tracking-[0.3em] uppercase hover:bg-white/10 transition-all scale-hover active:scale-95 shadow-xl">
              CONTACT NOW
            </Button>
          </motion.div>
        </motion.div>

        {/* Cinematic Player Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
          className="hidden md:block justify-self-end perspective-[1000px]"
        >
          <div className="glass p-10 rounded-[24px] w-[420px] relative overflow-hidden group border-white/5 shadow-2xl">
            {/* Glossy overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none" />
            
            <div className="flex items-center gap-6 mb-12">
              <div className="w-20 h-20 bg-zinc-900 border border-white/10 rounded-2xl flex items-center justify-center text-muted group-hover:text-primary transition-all duration-700 overflow-hidden relative">
                <img 
                  src="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=200&auto=format&fit=crop" 
                  alt="Artwork" 
                  className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-1000"
                />
                <Music size={32} className="relative z-10" />
              </div>
              <div className="flex-1 overflow-hidden">
                <div className="text-[10px] tracking-[0.3em] uppercase text-primary font-bold mb-1">Now Playing</div>
                <div className="text-2xl font-black truncate uppercase tracking-tighter">Midnight Echoes</div>
                <div className="text-[11px] opacity-40 uppercase tracking-[0.2em] mt-1 italic">Produced by Shib Shankar</div>
              </div>
            </div>

            {/* Premium Waveform */}
            <div className="flex items-end gap-[4px] h-16 mb-12 px-2 leading-none">
              {[30, 50, 80, 40, 95, 100, 70, 85, 35, 90, 60, 45, 75, 40, 20].map((h, i) => (
                <motion.div 
                  key={i}
                  animate={{ height: [`${h}%`, `${Math.max(h*0.6, Math.min(100, h * 1.3))}%`, `${h}%`] }}
                  transition={{ duration: 1.5 + Math.random(), repeat: Infinity, ease: "easeInOut" }}
                  className={cn(
                    "flex-1 rounded-full transition-colors duration-500",
                    i > 2 && i < 11 ? "bg-primary neon-glow-accent" : "bg-white/10"
                  )}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>

            <div className="flex items-center justify-between">
              <div className="text-[11px] font-black tracking-[0.2em] opacity-50 font-mono">02:45 / 04:12</div>
              <motion.div 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-black cursor-pointer shadow-xl hover:bg-primary transition-colors"
              >
                <Play className="fill-current ml-1" size={24} />
              </motion.div>
              <div className="opacity-30 hover:opacity-100 transition-opacity cursor-pointer">
                <Sliders size={20} />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Modern Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[9px] tracking-[0.5em] uppercase font-bold">Scroll</span>
        <div className="w-[1px] h-16 bg-gradient-to-b from-primary to-transparent" />
      </motion.div>
    </section>
  );
};

const BeatCard: FC<{ beat: (typeof BEATS)[number] }> = ({ beat }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showEmbed, setShowEmbed] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = (e: MouseEvent) => {
    e.stopPropagation();
    if (isPlaying) {
      audioRef.current?.pause();
    } else {
      audioRef.current?.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <>
      <motion.div
        whileHover={{ y: -10 }}
        className="group relative h-full flex flex-col"
      >
        {/* Glow behind card */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-purple-600 rounded-[24px] blur opacity-0 group-hover:opacity-30 transition duration-1000 group-hover:duration-200"></div>
        
        <Card className="relative h-full flex flex-col glass-dark border-white/5 group-hover:border-primary/50 transition-all duration-500 rounded-[24px] overflow-hidden">
          <div className="relative aspect-square overflow-hidden group/img">
            <img 
              src={beat.thumbnail} 
              alt={beat.title}
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
            />
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
            
            {/* Play/Preview Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <Button 
                size="icon" 
                className="w-16 h-16 rounded-full bg-primary text-black hover:bg-white neon-glow-accent scale-90 group-hover:scale-100 transition-all duration-500"
                onClick={togglePlay}
              >
                {isPlaying ? <Pause className="fill-current" /> : <Play className="ml-1 fill-current" />}
              </Button>
            </div>

            {/* Meta Tags */}
            <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
              {beat.tag && (
                <Badge className="bg-primary/90 backdrop-blur-md text-black border-none px-3 py-1 font-black text-[9px] tracking-widest rounded-full uppercase">
                  {beat.tag}
                </Badge>
              )}
              <div className="px-3 py-1 bg-black/60 backdrop-blur-md rounded-full border border-white/20 flex items-center gap-2">
                 <div className="w-1 h-1 bg-primary rounded-full animate-pulse" />
                 <span className="text-[9px] font-bold tracking-widest text-secondary uppercase">{beat.duration || "3:00"}</span>
              </div>
            </div>

            <audio ref={audioRef} src={beat.audio} onEnded={() => setIsPlaying(false)} />
          </div>

          <CardHeader className="p-6">
            <div className="flex justify-between items-start mb-3">
              <div>
                <CardTitle className="text-xl font-black tracking-tight truncate pr-4 uppercase leading-none mb-2">{beat.title}</CardTitle>
                <CardDescription className="text-[10px] tracking-[0.3em] uppercase text-primary font-bold">
                  {beat.genre}
                </CardDescription>
              </div>
              <div className="text-right">
                <div className="text-lg font-black tracking-tighter text-white mb-0.5">${beat.price}</div>
                <div className="text-[9px] tracking-widest uppercase text-muted font-bold">{beat.bpm} BPM</div>
              </div>
            </div>
          </CardHeader>

          <CardFooter className="p-6 pt-0 mt-auto grid grid-cols-2 gap-3">
            <Button 
              className="rounded-full bg-white/5 border border-white/10 text-white hover:bg-white hover:text-black font-black text-[10px] tracking-widest uppercase transition-all h-12"
              onClick={() => setShowEmbed(true)}
            >
               LISTEN FULL
            </Button>
            <Button className="rounded-full bg-primary text-black font-black text-[10px] tracking-widest uppercase hover:bg-white neon-glow-accent transition-all h-12">
               BUY NOW
            </Button>
          </CardFooter>
        </Card>
      </motion.div>

      {/* Embed Modal */}
      <AnimatePresence>
        {showEmbed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-10"
          >
            <div className="absolute inset-0 bg-black/90 backdrop-blur-xl" onClick={() => setShowEmbed(false)} />
            
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              className="relative w-full max-w-4xl aspect-video glass-dark border border-white/10 rounded-[32px] overflow-hidden shadow-2xl"
            >
              <button 
                className="absolute top-6 right-6 z-10 w-12 h-12 rounded-full bg-black/50 border border-white/10 flex items-center justify-center text-white hover:bg-primary hover:text-black transition-all"
                onClick={() => setShowEmbed(false)}
              >
                <X size={24} />
              </button>

              <div className="w-full h-full">
                {beat.playerType === 'youtube' ? (
                  <iframe 
                    width="100%" 
                    height="100%" 
                    src={`${beat.embedUrl}?autoplay=1`} 
                    title={beat.title}
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                    allowFullScreen
                  />
                ) : (
                  <iframe 
                    width="100%" 
                    height="100%" 
                    scrolling="no" 
                    frameBorder="no" 
                    allow="autoplay" 
                    src={beat.embedUrl}
                  />
                )}
              </div>
              
              <div className="absolute bottom-10 left-10 right-10 flex items-center justify-between pointer-events-none">
                <div>
                  <h3 className="text-3xl font-black uppercase tracking-tighter">{beat.title}</h3>
                  <p className="text-primary tracking-[0.4em] uppercase text-xs font-bold mt-2">Shib Shankar Official</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const FeaturedBeats = () => {
  return (
    <section id="beats" className="py-24 md:py-48 px-6 md:px-12 lg:px-20 relative overflow-hidden bg-black outline-none border-none">
      {/* Background Decorative Text */}
      <div className="absolute top-40 -right-20 text-[200px] font-black text-white/[0.015] uppercase leading-none select-none pointer-events-none tracking-tighter hidden lg:block">
        VIBES
      </div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-24 gap-12">
          <motion.div
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             transition={{ duration: 1 }}
             viewport={{ once: true }}
          >
            <div className="flex items-center gap-6 mb-8">
              <div className="w-12 h-[2px] bg-primary neon-glow-accent" />
              <div className="text-primary text-[11px] tracking-[0.5em] font-black uppercase">Collection 2024</div>
            </div>
            <h2 className="text-6xl md:text-8xl lg:text-[110px] font-black mb-10 uppercase tracking-[-0.04em] leading-[0.85] text-white">
              Featured<br/><span className="text-white/10 italic">Sonic Artifacts</span>
            </h2>
            <p className="text-secondary max-w-2xl text-lg md:text-xl font-light leading-relaxed">
              Experience the pinnacle of urban sound design. High-fidelity instrumentals meticulously crafted for artists who demand excellence.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex items-center gap-6"
          >
            <Tabs defaultValue="all" className="w-full sm:w-[380px]">
              <TabsList className="bg-white/5 border border-white/10 p-2 rounded-full h-16 w-full">
                <TabsTrigger value="all" className="rounded-full h-full flex-1 text-[10px] font-black tracking-widest data-[state=active]:bg-primary data-[state=active]:text-black transition-all">ALL</TabsTrigger>
                <TabsTrigger value="drill" className="rounded-full h-full flex-1 text-[10px] font-black tracking-widest data-[state=active]:bg-primary data-[state=active]:text-black transition-all">DRILL</TabsTrigger>
                <TabsTrigger value="trap" className="rounded-full h-full flex-1 text-[10px] font-black tracking-widest data-[state=active]:bg-primary data-[state=active]:text-black transition-all">TRAP</TabsTrigger>
              </TabsList>
            </Tabs>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-14">
          {BEATS.map((beat, i) => (
            <motion.div
              key={beat.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -15, transition: { duration: 0.4, ease: "easeOut" } }}
              className="group"
            >
              <BeatCard beat={beat} />
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 flex justify-center"
        >
          <Button variant="outline" className="rounded-full px-16 h-20 border-white/10 hover:border-primary/50 text-[12px] font-black tracking-[0.4em] uppercase group hover:bg-white/10 transition-all text-white scale-hover active:scale-95">
            Explore Full Catalog <ArrowRight className="ml-4 w-5 h-5 group-hover:translate-x-3 transition-transform duration-500" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

const YouTubeShowcase = () => {
  return (
    <section id="videos" className="py-24 md:py-48 px-6 md:px-12 lg:px-20 relative bg-[#070707] overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-32 md:mb-40 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-6 mb-8">
              <div className="w-12 h-[2px] bg-primary neon-glow-accent" />
              <div className="text-primary text-[11px] tracking-[0.5em] font-black uppercase">Visual Experience</div>
            </div>
            <h2 className="text-6xl md:text-8xl lg:text-[110px] font-black mb-12 uppercase tracking-[-0.04em] leading-[0.85] text-white">
              STUDIO<br/><span className="text-white/10 italic">TELEVISION</span>
            </h2>
            <p className="text-secondary text-lg md:text-2xl font-light leading-relaxed">
              Behind the scenes, visualizers, and production tutorials. Experience the creative process in full motion.
            </p>
          </motion.div>
          
          <Button size="lg" variant="outline" className="rounded-full px-12 h-20 border-white/20 hover:bg-white/5 text-[11px] font-black tracking-[0.3em] uppercase group transition-all shadow-xl text-white">
            Subscribe YouTube <Youtube className="ml-4 w-5 h-5 text-red-500 group-hover:scale-125 transition-transform" />
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-14">
          {/* Main Showcase Videos */}
          <div className="lg:col-span-8 flex flex-col gap-10 md:gap-14">
            <div className="grid sm:grid-cols-2 gap-10">
              {YOUTUBE_VIDEOS.filter(v => v.type === "feature").map((video, i) => (
                <motion.div
                  key={video.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1, duration: 0.8 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8 }}
                  className="group relative rounded-[32px] overflow-hidden aspect-video border border-white/5 glass transition-all"
                >
                  <iframe 
                    width="100%" 
                    height="100%" 
                    src={`https://www.youtube.com/embed/${video.videoId}`}
                    title={video.title}
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                    className="opacity-60 group-hover:opacity-100 transition-opacity duration-700"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent pointer-events-none transition-transform duration-500 transform translate-y-2 group-hover:translate-y-0">
                    <h3 className="text-xl font-black uppercase tracking-tighter text-white">{video.title}</h3>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               whileHover={{ scale: 1.02 }}
               className="glass p-10 md:p-14 rounded-[48px] border-white/10 flex flex-col md:flex-row items-center justify-between gap-12 transition-all"
            >
              <div className="flex-1 text-center md:text-left">
                <h4 className="text-3xl font-black uppercase mb-4 tracking-tighter text-white">New Masterclass Available</h4>
                <p className="text-secondary text-base md:text-lg font-light leading-relaxed">Learn my secret vocal chain processing for modern drill and trap. 45 minutes of pure technical knowledge.</p>
              </div>
              <Button size="lg" className="rounded-full bg-white text-black font-black uppercase tracking-widest text-[10px] px-12 h-16 hover:bg-primary transition-all hover:scale-105 active:scale-95 neon-glow-accent">
                Watch Academy
              </Button>
            </motion.div>
          </div>

          {/* Social/Shorts Sidebar */}
          <div className="lg:col-span-4 flex flex-col gap-10">
            <div className="text-[10px] font-black tracking-[0.5em] uppercase text-primary mb-2">Shorts & Process</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-8">
              {YOUTUBE_VIDEOS.filter(v => v.type === "short").map((video, i) => (
                <motion.div
                  key={video.id}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + (i * 0.1), duration: 0.8 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02 }}
                  className="group relative rounded-3xl overflow-hidden aspect-[9/16] max-h-[350px] border border-white/10 glass transition-all"
                >
                  <img 
                    src={video.thumbnail} 
                    alt={video.title}
                    className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full glass flex items-center justify-center text-white scale-0 group-hover:scale-100 transition-transform duration-500 border border-white/20">
                      <Play size={24} className="fill-current ml-1" />
                    </div>
                  </div>
                  <div className="absolute bottom-8 left-8 right-8">
                    <h4 className="text-sm font-black uppercase tracking-widest text-white">{video.title}</h4>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const TestimonialsSection = () => {
  const [emblaRef] = useEmblaCarousel({ 
    loop: true, 
    align: "start",
    slidesToScroll: 1,
    dragFree: true
  }, [Autoplay({ delay: 5000, stopOnInteraction: false })]);

  return (
    <section className="py-24 md:py-48 px-6 md:px-12 lg:px-20 relative overflow-hidden bg-black">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.06)_0%,transparent_70%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col items-center text-center mb-32 md:mb-40">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl"
          >
            <div className="flex items-center justify-center gap-6 mb-8">
              <div className="w-12 h-[2px] bg-primary neon-glow-accent" />
              <div className="text-primary text-[11px] tracking-[0.5em] font-black uppercase">Industry Voices</div>
              <div className="w-12 h-[2px] bg-primary neon-glow-accent" />
            </div>
            <h2 className="text-6xl md:text-8xl lg:text-[110px] font-black uppercase tracking-[-0.04em] leading-[0.85] mb-12 text-white">
              VERIFIED<br/><span className="text-white/10 italic">ECHOES</span>
            </h2>
            <p className="text-secondary text-lg md:text-2xl font-light leading-relaxed max-w-2xl mx-auto">
              Trusted by independent artists and major labels worldwide. The sonic gold standard in modern production.
            </p>
          </motion.div>
        </div>

        <div className="overflow-hidden cursor-grab active:cursor-grabbing pb-12" ref={emblaRef}>
          <div className="flex gap-10">
            {TESTIMONIALS.map((testimonial, i) => (
              <div key={testimonial.id} className="flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] min-w-0">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ y: -10 }}
                  transition={{ delay: i * 0.1, duration: 0.8 }}
                  viewport={{ once: true }}
                  className="h-full group p-1"
                >
                  <Card className="h-full glass-dark border-white/10 group-hover:border-primary/50 transition-all duration-700 rounded-[48px] p-12 flex flex-col relative overflow-hidden shadow-2xl">
                    <Quote className="absolute top-10 right-10 text-white/5 w-28 h-28 rotate-12 -z-10 group-hover:text-primary/10 transition-colors duration-700" />
                    
                    <div className="flex items-center gap-6 mb-10">
                      <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white/10 group-hover:border-primary/50 transition-all">
                        <img 
                          src={testimonial.avatar} 
                          alt={testimonial.name} 
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      </div>
                      <div>
                        <div className="font-black uppercase tracking-tight text-xl text-white">{testimonial.name}</div>
                        <div className="text-[11px] tracking-widest uppercase text-primary font-bold">{testimonial.role}</div>
                      </div>
                    </div>

                    <p className="text-secondary font-light leading-relaxed text-lg md:text-xl italic flex-1">
                      "{testimonial.content}"
                    </p>

                    <div className="mt-10 flex gap-1.5">
                      {[...Array(5)].map((_, star) => (
                        <div key={star} className="w-2 h-2 rounded-full bg-primary/20 group-hover:bg-primary transition-all duration-500" />
                      ))}
                    </div>
                  </Card>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const AboutSection = () => {
  return (
    <section id="about" className="py-24 md:py-48 px-6 md:px-12 lg:px-20 relative overflow-hidden bg-[#070707]">
      {/* Background Decorative Element */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] left-[-5%] w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* The main image container with a premium edge */}
            <div className="relative z-10 aspect-[4/5] overflow-hidden rounded-[40px] border border-white/10 group shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=1000&auto=format&fit=crop" 
                alt="Studio Atmosphere" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
              
              {/* Overlay Badge */}
              <div className="absolute bottom-10 left-10 right-10 glass p-8 rounded-3xl border-white/10 flex items-center justify-between">
                <div>
                  <div className="text-[10px] tracking-[0.3em] uppercase text-primary font-black mb-1">Based in</div>
                  <div className="text-xl font-bold uppercase tracking-tighter">Europe / Global</div>
                </div>
                <div className="w-12 h-12 bg-primary flex items-center justify-center rounded-full text-black">
                  <Check size={24} strokeWidth={3} />
                </div>
              </div>
            </div>

            {/* Background elements for depth */}
            <div className="absolute -top-10 -left-10 w-40 h-40 border-t-2 border-l-2 border-primary/20 -z-0" />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 border-b-2 border-r-2 border-purple-500/20 -z-0" />
          </motion.div>

          <div className="flex flex-col">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-[2px] bg-primary neon-glow-accent" />
                <div className="text-primary text-[10px] tracking-[0.5em] font-black uppercase">The Architect</div>
              </div>
              <h2 className="text-6xl md:text-8xl lg:text-[110px] font-black uppercase tracking-[-0.04em] leading-[0.85] mb-12 text-white">
                SONIC<br/><span className="text-white/10 italic">IDENTITY</span>
              </h2>
              <div className="space-y-6 text-secondary text-lg font-light leading-relaxed">
                <p>I am Shib Shankar, a visionary music producer and engineer committed to redefining the boundaries of modern sound. My work is not just about sequences and patterns; it's about translating raw emotion into high-fidelity experiences.</p>
                <p>With half a decade on the frontier of urban and cinematic production, I've developed a signature sound that pairs surgical precision with gritty, organic textures. It's about finding that perfect balance between digital clarity and analog warmth.</p>
              </div>
            </motion.div>

            <div className="grid grid-cols-2 gap-10 mt-4">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
              >
                <h4 className="text-white font-black text-sm uppercase tracking-widest mb-4 flex items-center gap-3">
                  <span className="w-2 h-2 bg-primary rounded-full" /> Workflow
                </h4>
                <p className="text-muted text-sm font-light leading-relaxed">
                  Every project follows a rigorous 3-stage sonic blueprint: conceptualization, surgical arrangement, and premium engineering.
                </p>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
              >
                <h4 className="text-white font-black text-sm uppercase tracking-widest mb-4 flex items-center gap-3">
                  <span className="w-2 h-2 bg-purple-500 rounded-full" /> Focus
                </h4>
                <p className="text-muted text-sm font-light leading-relaxed">
                  Specializing in dark cinematic trap, industrial phonk, and high-energy drill instrumentals that command attention.
                </p>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Stats and Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mt-12 md:mt-24">
          {[
            { label: "Platinum Credits", value: "12", sub: "Worldwide" },
            { label: "Global Streams", value: "20M+", sub: "All Platforms" },
            { label: "Custom Projects", value: "500+", sub: "Successfully Delivered" },
            { label: "Sonic Accuracy", value: "100%", sub: "Guaranteed Purity" }
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 1 }}
              viewport={{ once: true }}
              whileHover={{ y: -15, scale: 1.02 }}
              className="glass p-12 rounded-[48px] border-white/10 hover:border-primary/50 transition-all duration-700 text-center md:text-left group shadow-2xl relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="text-[10px] text-muted font-black uppercase tracking-[0.4em] mb-6 group-hover:text-primary transition-colors relative z-10">{stat.label}</div>
              <div className="text-5xl md:text-6xl font-black mb-4 tracking-tighter text-white relative z-10">{stat.value}</div>
              <div className="text-[11px] font-bold text-muted uppercase tracking-[0.2em] relative z-10">{stat.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 md:py-48 px-6 md:px-12 lg:px-20 relative overflow-hidden bg-black">
      {/* Decorative Background Labels */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 text-[180px] font-black text-white/[0.015] uppercase vertical-rl rotate-180 pointer-events-none whitespace-nowrap">
        EXPERIENCE THE SOUND
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="max-w-3xl mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[2px] bg-primary neon-glow-accent" />
              <div className="text-primary text-[10px] tracking-[0.5em] font-black uppercase">Professional Services</div>
            </div>
            <h2 className="text-6xl md:text-8xl lg:text-[110px] font-black uppercase tracking-[-0.04em] leading-[0.85] mb-12 text-white">
              AUDIO<br/><span className="text-white/10 italic">BOUTIQUE</span>
            </h2>
            <p className="text-secondary text-lg md:text-xl font-light leading-relaxed">
              Elevate your sonic identity with tailored production and post-production solutions. Every project treated as a unique masterpiece.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              viewport={{ once: true }}
              className="group relative"
            >
              {/* Glow Effect */}
              <div className={cn(
                "absolute -inset-0.5 rounded-[32px] blur-xl opacity-0 group-hover:opacity-20 transition duration-1000",
                service.color === "cyan" ? "bg-primary" : "bg-purple-500"
              )} />
              
              <Card className="relative h-full glass-dark border-white/5 group-hover:border-white/20 transition-all duration-700 rounded-[32px] overflow-hidden p-10 flex flex-col items-start text-left">
                <div className={cn(
                   "w-16 h-16 rounded-2xl flex items-center justify-center mb-10 transition-all duration-500 scale-100 group-hover:scale-110",
                   service.color === "cyan" ? "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-black" : "bg-purple-500/10 text-purple-400 group-hover:bg-purple-500 group-hover:text-white"
                )}>
                  {service.icon === "Music" && <Music size={28} />}
                  {service.icon === "Sliders" && <Sliders size={28} />}
                  {service.icon === "Waves" && <Waves size={28} />}
                  {service.icon === "Mic2" && <Mic2 size={28} />}
                  {service.icon === "Sparkles" && <Sparkles size={28} />}
                </div>
                
                <h3 className="text-2xl font-black uppercase mb-4 tracking-tighter transition-colors duration-500">{service.title}</h3>
                <p className="text-secondary font-light text-base leading-relaxed mb-10 min-h-[72px]">
                  {service.description}
                </p>
                
                <div className="mt-auto pt-8 border-t border-white/5 w-full flex items-center justify-between">
                  <div className="text-primary font-black tracking-widest text-[11px] uppercase group-hover:text-white transition-colors">
                    {service.price}
                  </div>
                  <motion.div 
                    whileHover={{ x: 5 }}
                    className="cursor-pointer"
                  >
                    <ArrowRight size={18} className="text-white/20 group-hover:text-primary transition-colors" />
                  </motion.div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 md:py-48 px-6 md:px-12 lg:px-20 relative overflow-hidden bg-[#050505]">
      {/* Background Decorative Text */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 text-[180px] font-black text-white/[0.01] uppercase vertical-rl pointer-events-none whitespace-nowrap">
        GET IN TOUCH
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-6 mb-8">
              <div className="w-12 h-[2px] bg-primary neon-glow-accent" />
              <div className="text-primary text-[11px] tracking-[0.5em] font-black uppercase">Direct Channels</div>
            </div>
            <h2 className="text-6xl md:text-8xl lg:text-[110px] font-black uppercase tracking-[-0.04em] leading-[0.85] mb-12 text-white">
              SONIC<br/><span className="text-white/10 italic">ALIGNMENT</span>
            </h2>
            <p className="text-secondary text-lg md:text-2xl font-light leading-relaxed mb-16 max-w-2xl">
              Whether you're ready to start a global anthem or need clinical engineering for your project, let's establish the connection. Ready to create something immortal.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mb-16">
              <motion.div 
                whileHover={{ y: -5 }}
                className="glass p-8 rounded-[32px] border-white/5 relative group cursor-pointer"
              >
                <div className="w-12 h-12 bg-green-500/10 text-green-400 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-green-500 group-hover:text-white transition-all duration-500">
                  <MessageCircle size={24} />
                </div>
                <div className="text-[10px] tracking-[0.2em] font-black text-muted uppercase mb-2">WhatsApp</div>
                <div className="text-xl font-bold uppercase tracking-tighter text-white">+1 (555) SHIB-BEATS</div>
              </motion.div>

              <motion.div 
                whileHover={{ y: -5 }}
                className="glass p-8 rounded-[32px] border-white/5 relative group cursor-pointer"
              >
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-black transition-all duration-500">
                  <Mail size={24} />
                </div>
                <div className="text-[10px] tracking-[0.2em] font-black text-muted uppercase mb-2">Email</div>
                <div className="text-xl font-bold uppercase tracking-tighter text-white">hello@ssbeats.pro</div>
              </motion.div>
            </div>

            <div className="flex items-center gap-6">
               {[
                 { icon: <Instagram size={20} />, label: "Instagram" },
                 { icon: <Youtube size={20} />, label: "YouTube" },
                 { icon: <Twitter size={20} />, label: "Twitter" }
               ].map((social, i) => (
                 <motion.div
                   key={i}
                   whileHover={{ scale: 1.1, y: -2 }}
                   className="w-14 h-14 glass rounded-full flex items-center justify-center text-white/40 hover:text-primary hover:border-primary/50 transition-all cursor-pointer border border-white/5 shadow-xl"
                 >
                   {social.icon}
                 </motion.div>
               ))}
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Form Glow */}
            <div className="absolute -inset-4 bg-primary/5 rounded-[48px] blur-3xl pointer-events-none" />
            
            <div className="relative glass-dark p-10 md:p-14 rounded-[40px] border border-white/5 shadow-2xl">
              <div className="flex items-center justify-between mb-12">
                <h3 className="text-3xl font-black uppercase tracking-tighter">Inquiry Portal</h3>
                <div className="text-[9px] tracking-[0.4em] font-black text-primary uppercase bg-primary/10 px-4 py-2 rounded-full">Secure Transmission</div>
              </div>

              <form className="space-y-10">
                <div className="grid md:grid-cols-2 gap-10">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted ml-1">Identity</label>
                    <Input 
                      placeholder="YOUR NAME" 
                      className="h-16 glass bg-black/20 border-white/5 rounded-2xl px-6 focus:border-primary/50 transition-all placeholder:text-muted/40 text-sm tracking-widest font-black uppercase"
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted ml-1">Freq. Address</label>
                    <Input 
                      placeholder="EMAIL@WORK.COM" 
                      type="email"
                      className="h-16 glass bg-black/20 border-white/5 rounded-2xl px-6 focus:border-primary/50 transition-all placeholder:text-muted/40 text-sm tracking-widest font-black uppercase"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted ml-1">Subject</label>
                  <Input 
                    placeholder="TYPE OF SERVICE" 
                    className="h-16 glass bg-black/20 border-white/5 rounded-2xl px-6 focus:border-primary/50 transition-all placeholder:text-muted/40 text-sm tracking-widest font-black uppercase"
                  />
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted ml-1">Manifesto</label>
                  <Textarea 
                    placeholder="DESCRIBE YOUR PROJECT VISION..." 
                    className="min-h-[160px] glass bg-black/20 border-white/5 rounded-[24px] p-6 focus:border-primary/50 transition-all placeholder:text-muted/40 text-sm leading-relaxed font-medium"
                  />
                </div>

                <div className="flex flex-col sm:flex-col items-center gap-6 pt-4">
                  <Button className="w-full h-18 rounded-full bg-primary text-state-500 font-black text-[12px] tracking-[0.4em] uppercase hover:bg-white hover:text-black neon-glow-accent transition-all">
                    SEND MESSAGE
                  </Button>
                  <Button variant="outline" className="w-full h-18 rounded-full border-white/20 text-white font-black text-[12px] tracking-[0.4em] uppercase hover:bg-white/5 transition-all">
                    BOOK NOW
                  </Button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-20 px-6 lg:px-10 border-t border-white/5 bg-[#030303] overflow-hidden">
      {/* Footer Ambient Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[300px] bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-12 mb-20">
          {/* Brand Column */}
          <div className="flex flex-col items-start">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="text-3xl font-black tracking-[0.4em] uppercase mb-8 cursor-pointer"
              onClick={scrollToTop}
            >
              S.S.<span className="text-primary truncate">BEATS</span>
            </motion.div>
            <p className="text-muted text-sm font-light leading-relaxed mb-10 max-w-[240px]">
              Defining the frontier of modern urban and cinematic sound. Professional production, mixing, and mastering for the digital age.
            </p>
            <div className="flex items-center gap-5">
              {[Instagram, Youtube, Twitter, Music].map((Icon, i) => (
                <motion.a 
                  key={i}
                  href="#"
                  whileHover={{ y: -3, color: "#00f0ff" }}
                  className="w-10 h-10 glass rounded-full flex items-center justify-center text-muted hover:border-primary/50 transition-all border border-white/5"
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-[10px] font-black tracking-[0.5em] uppercase text-muted/50 mb-8">Navigation</h4>
            <ul className="space-y-4">
              {["Home", "Beats", "Videos", "Services", "About"].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-sm font-bold uppercase tracking-widest text-secondary hover:text-primary transition-colors flex items-center group">
                    <span className="w-0 group-hover:w-4 h-[1px] bg-primary mr-0 group-hover:mr-3 transition-all" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Useful Links */}
          <div>
            <h4 className="text-[10px] font-black tracking-[0.5em] uppercase text-muted/50 mb-8">Resources</h4>
            <ul className="space-y-4">
              {["Licensing Info", "Terms of Service", "Privacy Policy", "Refund Policy", "FAQ"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm font-bold uppercase tracking-widest text-secondary hover:text-primary transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col">
            <h4 className="text-[10px] font-black tracking-[0.5em] uppercase text-muted/50 mb-8">Newsletter</h4>
            <p className="text-secondary text-xs font-medium uppercase tracking-widest mb-6 leading-loose">
              Join the sound elite. Get exclusive beats and production tips.
            </p>
            <div className="relative group">
              <Input 
                placeholder="EMAIL ADDRESS" 
                className="h-14 glass bg-white/5 border-white/5 rounded-2xl px-6 focus:border-primary/50 transition-all placeholder:text-white/10 text-[10px] font-black tracking-[0.2em] uppercase"
              />
              <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute right-2 top-2 bottom-2 px-6 bg-primary text-black rounded-xl text-[9px] font-black tracking-widest uppercase hover:bg-white transition-colors"
                onClick={(e) => e.preventDefault()}
              >
                JOIN
              </motion.button>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-muted text-[9px] font-black tracking-[0.4em] uppercase text-center md:text-left">
            &copy; {new Date().getFullYear()} SHIB SHANKAR PRODUCTIONS. THE FREQUENCY OF INNOVATION.
          </div>
          
          <motion.button 
            whileHover={{ y: -5 }}
            onClick={scrollToTop}
            className="flex items-center gap-4 text-[10px] font-black tracking-[0.4em] text-secondary hover:text-primary transition-colors uppercase group"
          >
            Back to top 
            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-primary group-hover:bg-primary group-hover:text-black transition-all">
              <ArrowRight size={14} className="-rotate-90" />
            </div>
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-primary selection:text-white font-sans overflow-x-hidden">
      <Navbar />
      <Hero />
      
      <div className="relative">
        {/* Background elements */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[150px] pointer-events-none" />
        
        <FeaturedBeats />
        <Separator className="bg-white/5 max-w-7xl mx-auto" />
        <YouTubeShowcase />
        <Separator className="bg-white/5 max-w-7xl mx-auto" />
        <AboutSection />
        <Separator className="bg-white/5 max-w-7xl mx-auto" />
        <TestimonialsSection />
        <Separator className="bg-white/5 max-w-7xl mx-auto" />
        <ServicesSection />
        <Separator className="bg-white/5 max-w-7xl mx-auto" />
        <ContactSection />
      </div>

      <Footer />
    </main>
  );
}
