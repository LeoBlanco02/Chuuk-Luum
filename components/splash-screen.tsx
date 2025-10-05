export function SplashScreen() {
  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-gradient-to-b from-[#0e2328] to-[#15333a]">
      <div className="w-24 h-24 rounded-full bg-[#0b1e22] border-2 border-[#1f4047] shadow-2xl mb-4 overflow-hidden">
        <img src="/logo.jpg" alt="Chuuk Luum Logo" className="w-full h-full object-cover" />
      </div>
      <h1 className="text-2xl font-bold text-foreground mb-2 tracking-wide">Chuuk Luum</h1>
      <p className="text-muted-foreground text-center px-8">Vigía de la Tierra · Analizando la salud del planeta…</p>
    </div>
  )
}
