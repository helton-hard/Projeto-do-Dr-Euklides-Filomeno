import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Facebook, Instagram, Twitter, Linkedin, Mail } from "lucide-react";
import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-lg font-bold mb-4" data-testid="text-footer-brand">EduLearn</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Transformando vidas através da educação online de qualidade.
            </p>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" data-testid="button-social-facebook">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" data-testid="button-social-instagram">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" data-testid="button-social-twitter">
                <Twitter className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" data-testid="button-social-linkedin">
                <Linkedin className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Categorias</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/categoria/tecnologia"><a className="hover:text-foreground transition-colors" data-testid="link-category-tech">Tecnologia</a></Link></li>
              <li><Link href="/categoria/marketing"><a className="hover:text-foreground transition-colors" data-testid="link-category-marketing">Marketing</a></Link></li>
              <li><Link href="/categoria/design"><a className="hover:text-foreground transition-colors" data-testid="link-category-design">Design</a></Link></li>
              <li><Link href="/categoria/negocios"><a className="hover:text-foreground transition-colors" data-testid="link-category-business">Negócios</a></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Suporte</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/sobre"><a className="hover:text-foreground transition-colors" data-testid="link-about">Sobre Nós</a></Link></li>
              <li><Link href="/contato"><a className="hover:text-foreground transition-colors" data-testid="link-contact">Contato</a></Link></li>
              <li><Link href="/ajuda"><a className="hover:text-foreground transition-colors" data-testid="link-help">Central de Ajuda</a></Link></li>
              <li><Link href="/termos"><a className="hover:text-foreground transition-colors" data-testid="link-terms">Termos de Uso</a></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Receba novidades e ofertas exclusivas
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Seu e-mail"
                className="flex-1"
                data-testid="input-newsletter-email"
              />
              <Button size="icon" data-testid="button-newsletter-submit">
                <Mail className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t text-center text-sm text-muted-foreground">
          <p data-testid="text-copyright">© 2025 EduLearn. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
