const Index = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 py-16">
      <div className="w-full max-w-xl space-y-10">
        <h1 className="font-serif text-3xl md:text-4xl text-foreground">Matilde Valente</h1>
        <ul className="font-serif text-lg md:text-xl leading-relaxed">
          <li>
            <a href="/hvdc/" className="text-foreground underline-offset-4 hover:underline">
              HVDC
            </a>
            <span className="text-muted-foreground"> — how it works, and what is still open</span>
          </li>
        </ul>
      </div>
      <footer className="mt-auto pt-12 text-sm text-muted-foreground/50 font-sans">
        mvalente.pt
      </footer>
    </div>
  );
};

export default Index;
