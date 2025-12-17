import Link from "next/link";

export default function Resources() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-6 text-center bg-zinc-50">
      <h1 className="font-serif text-4xl md:text-5xl mb-6">K-Beauty Insights</h1>
      <p className="text-zinc-500 font-light mb-12 max-w-lg mx-auto">
        Deep dives into manufacturing trends, ingredient analysis, and marketing strategies.
      </p>
      
      <div className="p-12 border border-dashed border-zinc-300 rounded-sm bg-white max-w-2xl w-full">
        <p className="text-zinc-400 mb-6 text-sm">
          The blog is currently being integrated via <strong>inblog</strong>.
          <br/> check back soon for updates.
        </p>
        <Link 
          href="/" 
          className="text-xs font-bold uppercase tracking-widest border-b border-black pb-1 hover:text-zinc-500 transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}