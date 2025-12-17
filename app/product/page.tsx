import { ArrowRight, Download, Check, Star } from "lucide-react";

export default function Product() {
  return (
    <div className="w-full bg-background">
      
      {/* 1. Header & Category */}
      <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
        <div className="mb-16">
          <span className="text-xs font-bold tracking-widest text-zinc-400 uppercase mb-4 block">Category</span>
          <h1 className="font-serif text-4xl md:text-5xl mb-6">Explore by Category</h1>
        </div>

        {/* Category Grid (Screenshot Look) */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {[
            { name: "Face care", img: "https://images.unsplash.com/photo-1734120273696-596f96658db9?q=80&w=629&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
            { name: "Hair care", img: "https://plus.unsplash.com/premium_photo-1677283511863-5a1ca19bcab8?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
            { name: "Body care", img: "https://plus.unsplash.com/premium_photo-1715604350990-45d2e6718e51?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
            { name: "Makeup",    img: "https://images.unsplash.com/photo-1594465919760-441fe5908ab0?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
            { name: "Bundles",   img: "https://plus.unsplash.com/premium_photo-1664304876722-0287d2c078b6?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }
          ].map((cat, i) => (
            <div key={i} className="group cursor-pointer text-center">
              <div className="aspect-[3/4] bg-zinc-50 mb-4 overflow-hidden rounded-sm relative">
                 <img 
                   src={cat.img} 
                   alt={cat.name} 
                   className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                 />
              </div>
              <div className="flex items-center justify-center gap-2 group-hover:text-zinc-600 transition-colors">
                <span className="font-medium text-sm">{cat.name}</span>
                <ArrowRight className="w-3 h-3" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Packaging (Private Label Skincare) */}
      <section className="py-20 px-6 max-w-7xl mx-auto border-t border-zinc-100">
        <div className="mb-12">
          <span className="text-xs font-bold tracking-widest text-zinc-400 uppercase mb-4 block">Packaging</span>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <h2 className="font-serif text-3xl md:text-4xl">Private Label Skincare</h2>
            <button className="inline-flex items-center gap-2 bg-zinc-100 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-zinc-200 transition-colors">
              <Download className="w-3 h-3" />
              Download Catalog
            </button>
          </div>
        </div>

        {/* Packaging Grid (Wider, Landscape feel) */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {[
            { title: "Minimalist Series", img: "https://images.unsplash.com/photo-1629198688000-71f23e745b6e?auto=format&fit=crop&w=600&q=80" },
            { title: "Eco-Friendly",      img: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1613&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
            { title: "Luxury Glass",      img: "https://images.unsplash.com/photo-1618331835717-801e976710b2?auto=format&fit=crop&w=600&q=80" },
            { title: "Tube Types",        img: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=600&q=80" },
            { title: "Gift Boxes",        img: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=600&q=80" }
          ].map((item, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="aspect-[4/3] bg-zinc-100 mb-3 overflow-hidden rounded-md">
                 <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:opacity-90 transition-opacity" />
              </div>
              <p className="text-xs font-bold text-zinc-500">{item.title} <span className="font-normal text-zinc-400">→</span></p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Creator Story */}
      <section className="py-24 bg-zinc-50">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div>
            <span className="text-xs font-bold tracking-widest text-zinc-400 uppercase mb-6 block">Creator Story</span>
            <h2 className="font-serif text-4xl md:text-5xl mb-8 leading-tight">
              We help make your<br />
              <span className="italic text-zinc-500">story a reality.</span>
            </h2>
            <p className="text-zinc-600 text-lg mb-8 font-light">
              Every creator has their own unique story behind each product. 
              What is your story? Tell us more about your vision.
            </p>
            
            {/* Keywords from Screenshot (Translated) */}
            <div className="space-y-4">
              {[
                { ko: "장인정신", en: "Master Craftsmanship" },
                { ko: "아토피 솔루션", en: "Sensitive Skin Solutions (Atopy)" },
                { ko: "청년창업가", en: "Young Entrepreneurship" },
                { ko: "나의 작은 꿈", en: "Realizing My Small Dream" },
              ].map((tag, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-8 h-px bg-zinc-300"></div>
                  <span className="font-serif italic text-zinc-800">{tag.en}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative h-[600px] rounded-sm overflow-hidden shadow-xl">
             <img 
               src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1000&q=80" 
               alt="Creator working" 
               className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
             />
             <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent text-white">
               <p className="font-serif italic text-xl">"From a sketch to a sold-out brand."</p>
             </div>
          </div>
        </div>
      </section>

      {/* 4. Production Plans */}
      <section className="py-24 px-6 max-w-6xl mx-auto">
         <div className="text-center mb-16">
            <span className="text-xs font-bold tracking-widest text-zinc-400 uppercase mb-4 block">Production</span>
            <h2 className="font-serif text-4xl">Choose Your Plan</h2>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Brand Plan */}
            <div className="border border-zinc-200 p-8 md:p-12 rounded-sm hover:border-zinc-400 transition-colors bg-white">
               <h3 className="font-serif text-2xl mb-2">Brand Plan</h3>
               <p className="text-zinc-400 text-sm mb-8 uppercase tracking-wider">For Emerging Creators</p>
               <div className="text-4xl font-bold mb-8">MOQ 3,000<span className="text-base font-normal text-zinc-400"> / sku</span></div>
               
               <ul className="space-y-4 mb-8">
                  {["Standard Formulations", "Stock Packaging Options", "3 Rounds of Sampling", "Standard Lead Time (4-6 weeks)"].map((feat, i) => (
                    <li key={i} className="flex items-center gap-3 text-zinc-600 text-sm">
                      <Check className="w-4 h-4 text-zinc-400" /> {feat}
                    </li>
                  ))}
               </ul>
               <button className="w-full py-4 border border-zinc-900 text-zinc-900 font-bold uppercase text-xs hover:bg-zinc-900 hover:text-white transition-all">
                 Start Brand Plan
               </button>
            </div>

            {/* Enterprise Plan */}
            <div className="border border-zinc-200 p-8 md:p-12 rounded-sm bg-zinc-900 text-white relative overflow-hidden">
               <div className="absolute top-0 right-0 bg-white text-black text-[10px] font-bold px-3 py-1 uppercase">Recommended</div>
               <h3 className="font-serif text-2xl mb-2">Enterprise Plan</h3>
               <p className="text-zinc-400 text-sm mb-8 uppercase tracking-wider">For Global Brands</p>
               <div className="text-4xl font-bold mb-8">MOQ 5,000<span className="text-base font-normal text-zinc-500"> / sku</span></div>
               
               <ul className="space-y-4 mb-8">
                  {["Custom Formula Development", "Custom Mold & Tooling", "Unlimited Sampling", "Priority Production Line", "Dedicated Project Manager"].map((feat, i) => (
                    <li key={i} className="flex items-center gap-3 text-zinc-300 text-sm">
                      <Star className="w-4 h-4 text-white" /> {feat}
                    </li>
                  ))}
               </ul>
               <button className="w-full py-4 bg-white text-zinc-900 font-bold uppercase text-xs hover:bg-zinc-200 transition-all">
                 Contact Sales
               </button>
            </div>
         </div>
      </section>

    </div>
  );
}