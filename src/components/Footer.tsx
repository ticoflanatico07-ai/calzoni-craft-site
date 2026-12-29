import logoCalzoni from "@/assets/logo-calzoni.png";

const Footer = () => {
  return (
    <footer className="py-10 bg-secondary border-t border-border/50">
      <div className="container px-2 sm:px-6">
        <div className="block w-20 mb-3 rounded-lg overflow-hidden">
          <img src={logoCalzoni} alt="Calzoni Pizzaria" className="w-full" />
        </div>
        <p className="font-body text-xs text-muted-foreground tracking-wider">
          © {new Date().getFullYear()} Calzoni Pizzaria. Todos os direitos reservados.
        </p>
        <p className="font-body text-xs text-muted-foreground tracking-wider mt-2">
          CALZONI PIZZARIA LTDA · CNPJ: 48.175.063/0001-05
        </p>
      </div>
    </footer>
  );
};

export default Footer;
