export function OfflinePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-[#0a0a0a] text-[#f0f0f0] px-6 text-center">
      <h1 className="text-3xl font-serif font-normal tracking-tight">The archive is offline</h1>
      <p className="mt-4 text-base text-[#a0a0a0] max-w-md text-pretty">
        This was a private photo and video archive I built on AWS. I took it offline instead of
        paying to keep it running, but the code is still on GitHub.
      </p>
      <a
        href="https://github.com/JKemay/kproj"
        className="mt-8 rounded-sm border border-white/20 bg-[#111111] px-5 py-2.5 text-sm text-[#f0f0f0] hover:border-white/40 transition-colors"
      >
        See the code
      </a>
    </main>
  );
}
