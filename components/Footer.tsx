export default function Footer() {
    return (
      <footer className="border-t border-zinc-200 py-12 mt-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h2 className="font-serif text-xl font-bold mb-4">K-OPS.</h2>
            <p className="text-zinc-500 text-sm max-w-xs leading-relaxed">
              Your on-the-ground manufacturing partner in Seoul. We make K-Beauty simple for global creators.
            </p>
          </div>
          <div>
            <h3 className="font-serif text-sm font-bold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-zinc-500">
              <li>hello@k-ops.com</li>
              <li>Seoul, South Korea</li>
            </ul>
          </div>
          <div>
            <h3 className="font-serif text-sm font-bold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm text-zinc-500">
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-zinc-100 text-xs text-zinc-400">
          © 2025 K-OPS Inc. All rights reserved.
        </div>
      </footer>
    );
  }