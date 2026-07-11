'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@heroui/react';

const navLinks = [
  { href: '/shop', label: 'Shop' },
  { href: '/flower-guide', label: 'Flower Guide' },
  { href: '/bouquet-builder', label: 'Build Bouquet' },
  { href: '/instant-gifts', label: 'Instant Gifts' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === '/shop') return pathname.startsWith('/shop');
    return pathname === href;
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/20 bg-white/80 shadow-sm backdrop-blur-lg'
          : 'border-b bg-white'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link href="/" className="text-xl font-bold text-pink-600">
          Petal &amp; Note
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-lg px-3 py-2 text-sm transition-all ${
                isActive(l.href)
                  ? 'bg-pink-50 font-medium text-pink-600'
                  : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3">
              <Link
                href="/profile"
                className={`text-sm transition-colors ${
                  isActive('/profile') ? 'font-medium text-pink-600' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {user.name}
              </Link>
              <Button size="sm" variant="tertiary" onPress={logout}>
                Logout
              </Button>
            </div>
          ) : (
            <div className="flex gap-2">
              <Link href="/login">
                <Button size="sm" variant="tertiary">
                  Login
                </Button>
              </Link>
              <Link href="/register">
                <Button size="sm" variant="primary">
                  Sign Up
                </Button>
              </Link>
            </div>
          )}
          <button
            className="ml-2 md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out md:hidden ${
          menuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="border-t border-white/20 bg-white/95 backdrop-blur-lg">
          <div className="flex flex-col gap-1 px-4 py-3">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-lg px-3 py-2 text-sm transition-all ${
                  isActive(l.href)
                    ? 'bg-pink-50 font-medium text-pink-600'
                    : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </Link>
            ))}
            {user && (
              <>
                <Link
                  href="/profile"
                  className={`rounded-lg px-3 py-2 text-sm transition-all ${
                    isActive('/profile')
                      ? 'bg-pink-50 font-medium text-pink-600'
                      : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                  }`}
                  onClick={() => setMenuOpen(false)}
                >
                  Profile
                </Link>
                <Link
                  href="/orders"
                  className={`rounded-lg px-3 py-2 text-sm transition-all ${
                    isActive('/orders')
                      ? 'bg-pink-50 font-medium text-pink-600'
                      : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'
                  }`}
                  onClick={() => setMenuOpen(false)}
                >
                  Orders
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
