import { useState } from 'react';

function App() {
  return (
    <div className="min-h-screen px-4 py-12 md:py-24 max-w-5xl mx-auto flex flex-col gap-16 md:gap-24">
      
      {/* Header / Hero */}
      <header className="flex flex-col items-start gap-4">
        <div className="glass-badge mb-2">SYSTEM.INITIALIZED</div>
        <h1 className="text-4xl md:text-6xl uppercase glitch-hover cursor-default">
          Rana Mutahhar
        </h1>
        <p className="text-xl md:text-2xl text-deaddrop-text-muted font-bold">
          Cybersecurity Researcher <span className="opacity-50">|</span> Developer <span className="opacity-50">|</span> DevSecOps Enthusiast
        </p>
        <div className="h-[1px] w-full bg-gradient-to-r from-white via-[rgba(255,255,255,0.2)] to-transparent mt-4 opacity-50"></div>
      </header>

      {/* Expertise & Specialization */}
      <section className="flex flex-col gap-6">
        <h2 className="text-2xl uppercase flex items-center gap-3">
          <span className="text-sm opacity-50">01.</span> Expertise
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-panel p-6 flex flex-col gap-3">
            <h3 className="text-lg font-bold">Burp Suite</h3>
            <p className="text-sm text-deaddrop-text-muted">Advanced Web Application Penetration Testing</p>
            <div className="mt-auto pt-4 flex gap-2">
              <span className="glass-badge !bg-white !text-black !border-white">EXPERT</span>
            </div>
          </div>
          
          <div className="glass-panel p-6 flex flex-col gap-3 border-[rgba(255,255,255,0.3)]">
            <h3 className="text-lg font-bold">Mobile APK Security</h3>
            <p className="text-sm text-deaddrop-text-muted">Flutter & Mobile Reverse Engineering and Hardening. Preventing application tampering.</p>
            <div className="mt-auto pt-4 flex gap-2">
              <span className="glass-badge">SPECIALIZATION</span>
            </div>
          </div>

          <div className="glass-panel p-6 flex flex-col gap-3">
            <h3 className="text-lg font-bold">Python</h3>
            <p className="text-sm text-deaddrop-text-muted">Security Scripting & Automation</p>
            <div className="mt-auto pt-4 flex gap-2">
              <span className="glass-badge opacity-70">INTERMEDIATE</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="flex flex-col gap-6">
        <h2 className="text-2xl uppercase flex items-center gap-3">
          <span className="text-sm opacity-50">02.</span> Projects
        </h2>
        <div className="flex flex-col gap-8">
          
          <div className="glass-panel p-8 flex flex-col md:flex-row gap-8 items-start relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity text-8xl font-black select-none pointer-events-none">
              01
            </div>
            <div className="flex flex-col gap-4 z-10 w-full">
              <h3 className="text-2xl font-bold uppercase tracking-wider">Cloud-Native DevSecOps Security Platform</h3>
              <p className="text-deaddrop-text-muted leading-relaxed">
                Unified security platform showcasing Kubernetes security, container hardening, and automated CI/CD security gating.
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="glass-badge text-[10px]">Kubernetes</span>
                <span className="glass-badge text-[10px]">CI/CD</span>
                <span className="glass-badge text-[10px]">Container Security</span>
              </div>
            </div>
          </div>

          <div className="glass-panel p-8 flex flex-col md:flex-row gap-8 items-start relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity text-8xl font-black select-none pointer-events-none">
              02
            </div>
            <div className="flex flex-col gap-4 z-10 w-full">
              <h3 className="text-2xl font-bold uppercase tracking-wider">Encrypted DeadDrop FileSystem</h3>
              <p className="text-deaddrop-text-muted leading-relaxed">
                Implementation of AES-256 encryption for secure, ephemeral data handling and cryptographic integrity. Designed for safe, one-time file transfers.
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="glass-badge text-[10px]">AES-256</span>
                <span className="glass-badge text-[10px]">Cryptography</span>
                <span className="glass-badge text-[10px]">Java Sockets</span>
              </div>
            </div>
          </div>

          <div className="glass-panel p-8 flex flex-col md:flex-row gap-8 items-start relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity text-8xl font-black select-none pointer-events-none">
              03
            </div>
            <div className="flex flex-col gap-4 z-10 w-full">
              <h3 className="text-2xl font-bold uppercase tracking-wider">Automated Vulnerability Scanner</h3>
              <p className="text-deaddrop-text-muted leading-relaxed">
                Python-based automation for recon and vulnerability discovery logic. Features custom crawlers and specific payload fuzzing for XSS and SQLi.
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="glass-badge text-[10px]">Python</span>
                <span className="glass-badge text-[10px]">Automation</span>
                <span className="glass-badge text-[10px]">Vulnerability Assessment</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Certification Roadmap */}
      <section className="flex flex-col gap-6">
        <h2 className="text-2xl uppercase flex items-center gap-3">
          <span className="text-sm opacity-50">03.</span> Certifications
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="flex flex-col gap-4">
            <h3 className="text-sm text-white uppercase tracking-widest opacity-80 mb-2">Verified Status</h3>
            
            <div className="glass-panel border-white/40 p-4 flex items-center justify-between">
              <span className="font-bold">TryHackMe Junior Penetration Tester</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </div>
            
            <div className="glass-panel border-white/40 p-4 flex items-center justify-between">
              <span className="font-bold">TryHackMe SOC Analyst</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-sm text-deaddrop-text-muted uppercase tracking-widest mb-2">Roadmap 2026</h3>
            
            <div className="p-4 border border-dashed border-deaddrop-border rounded-lg bg-[rgba(255,255,255,0.01)] text-deaddrop-text-muted opacity-70">
              <span className="font-bold">IBM Cybersecurity Analyst Professional</span>
            </div>
            
            <div className="p-4 border border-dashed border-deaddrop-border rounded-lg bg-[rgba(255,255,255,0.01)] text-deaddrop-text-muted opacity-70">
              <span className="font-bold">UoL Mobile Security (Malware Focus)</span>
            </div>
            
            <div className="p-4 border border-dashed border-deaddrop-border rounded-lg bg-[rgba(255,255,255,0.01)] text-deaddrop-text-muted opacity-70">
              <span className="font-bold">IBM Advanced App Security (Web Hacking)</span>
            </div>
            
            <div className="p-4 border border-dashed border-deaddrop-border rounded-lg bg-[rgba(255,255,255,0.01)] text-deaddrop-text-muted opacity-70">
              <span className="font-bold">Palo Alto Networks Infrastructure Security</span>
            </div>
          </div>

        </div>
      </section>

      {/* Secure Contact */}
      <section className="flex flex-col gap-6">
        <h2 className="text-2xl uppercase flex items-center gap-3">
          <span className="text-sm opacity-50">04.</span> SECURE_COMM_CHANNEL
        </h2>
        
        <div className="glass-panel p-8 md:p-12 relative overflow-hidden">
          {/* Decorative scanner line */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-white opacity-20 animate-[scan_3s_ease-in-out_infinite]"></div>
          
          <form 
            action="https://formspree.io/f/xdayvakz" 
            method="POST"
            className="flex flex-col gap-6 relative z-10"
          >
            <div className="flex flex-col gap-2">
              <p className="text-sm text-deaddrop-text-muted mb-4">
                Initiate encrypted transmission to: <a href="mailto:mutahharrana1@gmail.com" className="text-white hover:underline">mutahharrana1@gmail.com</a>
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-xs uppercase tracking-widest opacity-70">Alias / Name</label>
                <input type="text" id="name" name="name" required className="glass-input" placeholder="Enter your designation..." />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-xs uppercase tracking-widest opacity-70">Return Address (Email)</label>
                <input type="email" id="email" name="email" required className="glass-input" placeholder="Enter your email..." />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-xs uppercase tracking-widest opacity-70">Payload (Message)</label>
              <textarea id="message" name="message" required rows={5} className="glass-input resize-none" placeholder="Enter transmission details..."></textarea>
            </div>

            {/* HONEYPOT FIELD - Invisible to users, catches bots */}
            <input type="text" name="_gotcha" tabIndex="-1" autoComplete="off" className="hidden" />

            <button type="submit" className="glass-button self-start mt-4">
              Transmit Payload
            </button>
          </form>

        </div>
      </section>

      <footer className="mt-12 pt-8 border-t border-deaddrop-border flex justify-between items-center text-xs text-deaddrop-text-muted uppercase">
        <p>© {new Date().getFullYear()} RANA MUTAHHIR. ALL RIGHTS RESERVED.</p>
        <p>SECURE CONNECTION ESTABLISHED.</p>
      </footer>

    </div>
  )
}

export default App
