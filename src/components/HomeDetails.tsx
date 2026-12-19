import { ArrowUpRight, Gift, Pizza } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ANOTAAI_LINK, LOYALTY_COUPONS_REQUIRED, PIZZA_SIZES } from "@/lib/constants";
import { trackOrderClick } from "@/lib/analytics";

export function SizesSection() {
  return (
    <section id="cardapio" className="py-16 md:py-20 bg-secondary">
      <div className="container mx-auto px-2 sm:px-6 max-w-4xl">
        <h2 className="font-display text-3xl md:text-4xl text-center font-bold mb-8">Tamanhos e preços</h2>
        <div className="divide-y divide-border border-y border-border">
          {PIZZA_SIZES.map((pizza) => (
            <div key={pizza.name} className="py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div><h3 className="font-display text-xl text-foreground font-semibold">{pizza.name}</h3><p className="text-foreground/80 mt-1">{pizza.slices} fatias · {pizza.flavors} {pizza.flavors === 1 ? "sabor" : "sabores"}</p></div>
              <p className="text-primary font-semibold text-lg">{pizza.startingFrom && <span className="font-normal text-sm">a partir de </span>}{pizza.price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-8"><Button asChild size="lg" className="max-w-full h-auto min-h-11 whitespace-normal px-4 py-3 sm:px-8"><a href={ANOTAAI_LINK} target="_blank" rel="noopener noreferrer" onClick={() => trackOrderClick("hero")}>Ver cardápio completo <ArrowUpRight /></a></Button></div>
      </div>
    </section>
  );
}

export function CalzoneSection() {
  return (
    <section className="py-16 bg-background border-b border-border">
      <div className="container mx-auto px-2 sm:px-6 max-w-4xl text-center">
        <Pizza className="text-primary w-10 h-10 mx-auto mb-4" aria-hidden="true" />
        <p className="text-primary font-semibold uppercase text-sm mb-3">Acabou de chegar</p>
        <h2 className="font-display text-3xl md:text-4xl font-bold">Novidade: pizza Calzone</h2>
        <p className="text-foreground/80 text-lg mt-4 mb-7">Um novo sabor para reunir a família. Conheça nosso lançamento!</p>
        <Button asChild size="lg" className="max-w-full h-auto min-h-11 whitespace-normal px-4 py-3 sm:px-8"><a href={ANOTAAI_LINK} target="_blank" rel="noopener noreferrer" onClick={() => trackOrderClick("hero")}>Pedir agora <ArrowUpRight /></a></Button>
      </div>
    </section>
  );
}

export function LoyaltySection() {
  return (
    <section id="fidelidade" className="py-14 bg-secondary">
      <div className="container mx-auto px-2 sm:px-6 max-w-3xl text-center">
        <Gift className="w-8 h-8 text-primary mx-auto mb-4" aria-hidden="true" />
        <h2 className="font-display text-3xl font-bold mb-5">Cupom fidelidade</h2>
        <p className="text-lg md:text-xl leading-relaxed">Junte <strong className="text-primary">{LOYALTY_COUPONS_REQUIRED} cupons das pizzas grandes</strong> e ganhe <strong className="text-primary">uma pizza grande grátis</strong>.</p>
        <p className="text-foreground/80 leading-relaxed mt-4 mb-6">Nos pedidos pelo nosso link, você também tem cashback.</p>
        <Button asChild variant="outline" size="lg" className="max-w-full h-auto min-h-11 whitespace-normal px-4 py-3 sm:px-8"><a href={ANOTAAI_LINK} target="_blank" rel="noopener noreferrer">Peça Agora <ArrowUpRight /></a></Button>
      </div>
    </section>
  );
}

export function StorySection() {
  return (
    <section id="sobre" className="py-16 md:py-20 bg-background">
      <div className="container mx-auto px-2 sm:px-6 max-w-3xl text-center">
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-5">Sobre a Calzoni</h2>
        <p className="text-lg text-foreground/80 leading-relaxed">A Calzoni é uma pizzaria de Itaituba, com massa artesanal e ingredientes selecionados. Cada pizza é preparada para tornar os momentos à mesa ainda mais especiais.</p>
        <p className="font-display text-2xl md:text-3xl text-primary mt-6">Sabor que reúne a família!</p>
      </div>
    </section>
  );
}