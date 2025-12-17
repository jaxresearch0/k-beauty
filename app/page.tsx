import Link from "next/link";
import { ArrowRight, Zap, ShieldCheck, Users, Quote } from "lucide-react";

export default function Home() {
  return (
    <div className="w-full bg-white">
      
      {/* 1. HERO SECTION: Startups Style (Split Layout) */}
      <section className="min-h-screen flex flex-col md:flex-row items-center border-b border-zinc-100">
        {/* Left: Text */}
        <div className="w-full md:w-1/2 px-6 md:px-20 pt-32 pb-20 md:py-0 flex flex-col justify-center h-full z-10 bg-white">
          <span className="inline-block px-3 py-1 mb-6 text-[10px] font-bold tracking-[0.2em] uppercase bg-black text-white rounded-full w-fit">
            Beta Open
          </span>
          <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl leading-[0.9] mb-8 tracking-tight text-zinc-900">
            We help Creators<br />
            build their own <span className="italic text-zinc-500">brand.</span>
          </h1>
          <p className="text-lg text-zinc-600 font-light leading-relaxed mb-10 max-w-md">
            Don't just be an influencer. Be a founder.<br/>
            We provide the infrastructure to launch your K-Beauty line globally.
          </p>
          <div className="flex gap-4">
            <Link 
              href="/services" 
              className="bg-black text-white px-8 py-4 text-sm font-medium hover:bg-zinc-800 transition-all flex items-center gap-2"
            >
              Start Project <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
        
        {/* Right: Full Height Image */}
        <div className="w-full md:w-1/2 h-[50vh] md:h-screen relative overflow-hidden">
           {/* IMAGE: Cream Texture / High-end */}
           <img 
             src="https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=2787&auto=format&fit=crop" 
             alt="K-Beauty Texture" 
             className="absolute inset-0 w-full h-full object-cover"
           />
        </div>
      </section>


      {/* 2. WHY K-BEAUTY: Magazine Style (Image + Text Grid) */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="mb-16 md:mb-24 text-center md:text-left">
           <h2 className="font-serif text-4xl md:text-5xl mb-4">Why K-Beauty?</h2>
           <p className="text-zinc-500 max-w-xl">The global standard for skincare innovation.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-12">
           {/* Card 1: Image Left */}
           <div className="relative aspect-[4/5] bg-zinc-100 group overflow-hidden">
              {/* IMAGE: Laboratory / Science */}
              <img 
  src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=2148&auto=format&fit=crop" 
  alt="K-Beauty Skincare Product" 
/>
              <div className="absolute bottom-0 left-0 p-8 bg-gradient-to-t from-black/80 to-transparent w-full text-white">
                <h3 className="font-serif text-2xl mb-2">Advanced Formulations</h3>
                <p className="text-sm opacity-90 font-light">Access the R&D labs used by luxury global brands.</p>
              </div>
           </div>

           {/* Card 2: Image Right (Offset) */}
           <div className="relative aspect-[4/5] bg-zinc-100 group overflow-hidden md:mt-20">
              {/* IMAGE: Clean Ingredients / Nature */}
              <img 
  src="https://images.unsplash.com/photo-1555820585-c5ae44394b79?q=80&w=725&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
  alt="K-Beauty Model" 
/>
              <div className="absolute bottom-0 left-0 p-8 bg-gradient-to-t from-black/80 to-transparent w-full text-white">
                <h3 className="font-serif text-2xl mb-2">Clean & Vegan</h3>
                <p className="text-sm opacity-90 font-light">EWG Green grade ingredients are our standard.</p>
              </div>
           </div>
        </div>
      </section>


      {/* 3. WHY US: Startup Feature Grid */}
      <section className="py-24 px-6 bg-zinc-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <h2 className="font-serif text-4xl md:text-5xl max-w-md leading-tight">
              The Operating System for Beauty Creators.
            </h2>
            <p className="text-zinc-500 max-w-xs text-sm leading-relaxed">
              We replaced the old, complex agency model with a transparent, tech-enabled platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                icon: Zap, 
                title: "Fastest Turnaround", 
                desc: "From idea to sample in 2 weeks. Launch your brand before the trend fades." 
              },
              { 
                icon: Users, 
                title: "Lowest MOQ in Industry", 
                desc: "Factories want 10k units. We got you 1k. Test the market without the inventory risk." 
              },
              { 
                icon: ShieldCheck, 
                title: "Safe Transactions", 
                desc: "No more risky wire transfers. Our Escrow system protects your funds until QC is passed." 
              }
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 md:p-10 border border-zinc-100 hover:shadow-xl transition-shadow duration-300 rounded-sm">
                <div className="w-12 h-12 bg-zinc-100 rounded-full flex items-center justify-center mb-6 text-black">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-xl mb-3">{item.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* 4. REVIEW: Social Proof */}
      <section className="py-32 px-6 border-b border-zinc-100 bg-white">
        <div className="max-w-4xl mx-auto text-center relative">
          <Quote className="w-12 h-12 text-zinc-200 mx-auto mb-8" />
          <h2 className="font-serif text-3xl md:text-5xl leading-tight mb-10 text-zinc-800">
            "K-OPS managed everything seamlessly. 
            I could focus on my content while they handled the factory, shipping, and customs. 
            My brand launched in just 4 months."
          </h2>
          <div className="flex items-center justify-center gap-4">
             {/* IMAGE: Influencer Profile */}
             <div className="w-14 h-14 bg-zinc-200 rounded-full overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=2864&auto=format&fit=crop"
                  alt="Sarah J"
                  className="w-full h-full object-cover"
                />
             </div>
             <div className="text-left">
               <p className="font-bold text-sm">Sarah J.</p>
               <p className="text-xs text-zinc-400 uppercase tracking-widest">Beauty Creator (800k followers)</p>
             </div>
          </div>
        </div>
      </section>


      {/* 5. STORY: "Bound" Origin */}
      <section className="py-32 px-6 max-w-7xl mx-auto bg-white">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
          
          {/* Left: The Snapshot Image */}
          <div className="relative flex justify-center md:justify-end">
             {/* Polaroid Style Frame */}
             <div className="aspect-[4/5] w-full max-w-sm bg-white rotate-[-3deg] shadow-2xl border-[12px] border-white relative overflow-hidden">
                {/* IMAGE: Community / Candid */}
                <img 
                  src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=2532&auto=format&fit=crop"
                  alt="Bound Community"
                  className="absolute inset-0 w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />
             </div>
          </div>

          {/* Right: The Text */}
          <div>
            <span className="text-xs font-bold tracking-widest text-zinc-400 uppercase mb-6 block">Our Origin</span>
            <h2 className="font-serif text-4xl md:text-5xl mb-8 leading-tight">
              We come from the community we serve.
            </h2>
            <div className="space-y-6 text-lg text-zinc-600 font-light leading-relaxed">
              <p>
                Before K-OPS, we built <strong>'Bound'</strong>, a wellness community for creators. 
                We saw firsthand how difficult it was for our friends to monetize their influence.
              </p>
              <p>
                They had the audience, but no way to make the product. 
                Factories ignored them, and agents overcharged them.
              </p>
              <p>
                We built K-OPS to change that. 
                <strong>Our mission is simple: Helping influencers grow their business.</strong>
                We are the partners we wish we had.
              </p>
            </div>
            
            <div className="mt-12 pt-8 border-t border-zinc-100">
              <p className="font-serif text-xl italic text-zinc-800">
                — The K-OPS Team
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Footer Call to Action */}
      <section className="py-20 bg-black text-white text-center px-6">
        <h2 className="font-serif text-4xl mb-8">Ready to start?</h2>
        <Link 
          href="/services" 
          className="inline-block bg-white text-black px-10 py-4 text-sm font-bold tracking-wide hover:bg-zinc-200 transition-colors"
        >
          GET A FREE CONSULTATION
        </Link>
      </section>
      
    </div>
  );
}
// testing!!