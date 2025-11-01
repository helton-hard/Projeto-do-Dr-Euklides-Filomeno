import { Search, ShoppingCart, User, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "wouter";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex h-20 items-center justify-between gap-6">
          <Link href="/" className="text-2xl font-bold text-primary hover-elevate active-elevate-2 rounded-md px-3 py-2" data-testid="link-home">
            EduLearn
          </Link>

          <div className="hidden flex-1 max-w-md md:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Buscar cursos, mentores..."
                className="pl-10"
                data-testid="input-search"
              />
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-2">
            <Button variant="ghost" asChild data-testid="button-courses">
              <Link href="/cursos">Cursos</Link>
            </Button>
            <Button variant="ghost" asChild data-testid="button-mentors">
              <Link href="/mentores">Mentores</Link>
            </Button>
            <Button variant="ghost" size="icon" data-testid="button-cart">
              <ShoppingCart className="h-5 w-5" />
            </Button>
            <Button variant="default" size="icon" asChild data-testid="button-account">
              <Link href="/entrar">
                <User className="h-5 w-5" />
              </Link>
            </Button>
          </nav>

          <Button variant="ghost" size="icon" className="md:hidden" data-testid="button-menu">
            <Menu className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </header>
  );
}
