export default function Footer() {
  return (
    <footer className="bg-black text-white border-t border-white/10 py-16 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <img src="/logo.svg" alt="DLF Logo" className="h-8 md:h-10 w-auto brightness-75 grayscale hover:grayscale-0 hover:brightness-100 transition-all duration-300" />
        </div>
        
        <div className="flex gap-6 text-sm font-sans tracking-widest uppercase text-gray-500">
          <a href="#" className="hover:text-accent transition-colors">Privacy</a>
          <a href="#" className="hover:text-accent transition-colors">Terms</a>
          <a href="#" className="hover:text-accent transition-colors">Sitemap</a>
        </div>

        <p className="text-gray-600 text-sm font-sans">
          &copy; {new Date().getFullYear()} DLF Limited. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
