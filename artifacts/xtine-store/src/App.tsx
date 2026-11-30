import { type ReactNode } from 'react';

export default function App() {
  return (
    <main className="min-h-screen bg-[#09090f] text-white flex items-center justify-center">
      <div className="text-center px-6">
        <h1 className="text-4xl font-bold tracking-tight">XtineCheats</h1>
        <p className="mt-3 text-[#a0a0b8]">Browse products below or visit a product page directly.</p>
        <a href="/" className="mt-6 inline-block rounded-lg bg-[#6C5CE7] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#7B6FF0]">
          View Products
        </a>
      </div>
    </main>
  );
}
