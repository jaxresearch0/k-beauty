import { CheckCircle2, ShieldCheck, TrendingUp, Users, Package, Factory, Globe2 } from "lucide-react";

export default function Services() {
  return (
    <div className="w-full bg-background">
      
      {/* 1. Header & Why Us */}
      <section className="pt-32 pb-20 px-6 max-w-6xl mx-auto">
        <div className="text-center max-w-4xl mx-auto mb-20">
          <span className="text-xs font-bold tracking-widest text-zinc-400 uppercase mb-4 block">Why Us</span>
          <h1 className="font-serif text-5xl md:text-6xl mb-8 leading-tight">
            Complex manufacturing,<br />
            simplified for <span className="italic text-zinc-500">global brands.</span>
          </h1>
          <p className="text-zinc-600 text-lg font-light leading-relaxed">
            We handle the heavy lifting of cross-border manufacturing with safety and expertise.
          </p>
        </div>

        {/* Why Us Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-zinc-100 pt-12">
          {[
            { 
              icon: TrendingUp, 
              title: "Lowest MOQ", 
              desc: "Start small, scale fast. We offer the most competitive minimum order quantities in the industry to lower your initial risk." 
            },
            { 
              icon: ShieldCheck, 
              title: "Safe Transaction", 
              desc: "100% Escrow protection. Your funds are held securely until production milestones are met, ensuring peace of mind." 
            },
            { 
              icon: Users, 
              title: "Expert Consultation", 
              desc: "Direct access to K-Beauty veterans. We guide you from formulation to packaging selection with professional insights." 
            }
          ].map((item, i) => (
            <div key={i} className="bg-zinc-50/50 p-8 rounded-sm hover:bg-zinc-50 transition-colors">
              <item.icon className="w-8 h-8 text-zinc-400 mb-4" />
              <h3 className="font-serif text-xl mb-3">{item.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. How it works (5 Steps) */}
      <section className="py-24 bg-white border-y border-zinc-100">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="space-y-12">
            <span className="text-xs font-bold tracking-widest text-zinc-400 uppercase block">The Process</span>
            
            <div className="space-y-10">
              {[
                { title: "Meeting", desc: "Initial consultation to understand your brand vision and requirements." },
                { title: "Quotation", desc: "Transparent pricing including mold fees, formula costs, and shipping estimates." },
                { title: "Selection", desc: "Choose your packaging, ingredients, and textures from our curated library." },
                { title: "Production", desc: "Manufacturing begins in our CGMP-certified facilities with strict QC." },
                { title: "Shipping & Payment", desc: "Final quality check, balance payment, and global logistics handling." }
              ].map((step, i) => (
                <div key={i} className="flex gap-6 group">
                  <span className="font-serif text-3xl text-zinc-200 group-hover:text-black transition-colors min-w-[30px]">
                    0{i+1}
                  </span>
                  <div>
                    <h3 className="text-lg font-medium mb-1 group-hover:text-black transition-colors">{step.title}</h3>
                    <p className="text-zinc-500 font-light text-sm">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Right Image: Meeting/Planning Vibe */}
          <div className="relative h-[600px] overflow-hidden rounded-sm bg-zinc-100">
             <img 
               src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=80" 
               alt="Strategic Meeting" 
               className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
             />
          </div>
        </div>
      </section>

      {/* 3. Why Made in KR */}
      <section className="py-32 px-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-32">
          {/* Image Left for visual balance */}
           <div className="order-2 md:order-1 relative h-[500px] overflow-hidden rounded-sm">
             <img 
               src="https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=1200&q=80" 
               alt="K-Beauty Quality" 
               className="w-full h-full object-cover"
             />
          </div>
          
          <div className="order-1 md:order-2">
             <span className="text-xs font-bold tracking-widest text-zinc-400 uppercase mb-4 block">Why Korea</span>
             <h2 className="font-serif text-4xl mb-6">Why top influencers choose <br/>"Made in Korea"</h2>
             <div className="space-y-6 text-zinc-600 font-light leading-relaxed">
               <p>
                 <strong className="text-black font-medium block mb-1">Safety & Quality</strong>
                 Korea sets the global standard for cosmetic safety. Our rigorous testing protocols ensure every product is hypoallergenic and effective.
               </p>
               <p>
                 <strong className="text-black font-medium block mb-1">Cost-Performance</strong>
                 Experience luxury-tier formulations at a fraction of the cost of European manufacturing, without compromising on quality.
               </p>
               <p>
                 <strong className="text-black font-medium block mb-1">Trend-setting Design</strong>
                 From minimal aesthetics to innovative packaging mechanisms, we lead the global beauty trends.
               </p>
             </div>
          </div>
        </div>

        {/* 4. Factory & Certifications */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div>
             <span className="text-xs font-bold tracking-widest text-zinc-400 uppercase mb-4 block">Our Facilities</span>
             <h2 className="font-serif text-4xl mb-6">World-Class Standards</h2>
             <p className="text-zinc-600 leading-relaxed mb-8">
               Our partner manufacturers uphold the exceptional standards that Korean skincare is renowned for. 
               Certified by globally recognized organizations, ensuring confidence for your brand.
             </p>
             
             {/* Certification Badges Grid */}
             <div className="grid grid-cols-3 gap-3">
               {["GMP Quality", "ISO 22716", "CPNP Ready", "Eve VEGAN", "Cruelty Free", "Halal"].map((cert, i) => (
                 <div key={i} className="border border-zinc-200 py-3 text-center text-[10px] font-bold tracking-wider text-zinc-500 uppercase rounded-sm hover:border-black hover:text-black transition-colors cursor-default">
                   {cert}
                 </div>
               ))}
             </div>
          </div>
          
          <div className="bg-zinc-100 h-[400px] relative overflow-hidden rounded-sm">
             <img 
               src="https://images.unsplash.com/photo-1574634534894-89d7576c8259?auto=format&fit=crop&w=1200&q=80" 
               alt="Clean Manufacturing Facility" 
               className="w-full h-full object-cover"
             />
             
             {/* Floating Info Cards */}
             <div className="absolute bottom-6 left-6 right-6 flex gap-4">
               <div className="bg-white/90 backdrop-blur p-4 flex-1 rounded-sm shadow-sm">
                  <Factory className="w-5 h-5 mb-2 text-zinc-800" />
                  <p className="text-xs font-bold">OEM/ODM</p>
               </div>
               <div className="bg-white/90 backdrop-blur p-4 flex-1 rounded-sm shadow-sm">
                  <Globe2 className="w-5 h-5 mb-2 text-zinc-800" />
                  <p className="text-xs font-bold">Global Export</p>
               </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}