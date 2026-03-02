export default function Footer() {
  return (
    <footer className="bg-neutral-950 py-12 text-center text-white/40">
      <div className="mx-auto max-w-7xl px-6">
        <p className="font-serif text-lg text-white/60">Edifício Harmonia</p>
        <p className="mt-2 text-sm">Vila do Golf • Ribeirão Preto/SP</p>
        <div className="my-8 h-px w-full bg-white/5" />
        <p className="text-xs">
          © {new Date().getFullYear()} Todos os direitos reservados. Valores sujeitos a alteração sem aviso prévio.
        </p>
      </div>
    </footer>
  );
}
