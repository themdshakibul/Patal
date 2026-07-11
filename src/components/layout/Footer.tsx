import Link from 'next/link';

const linkCls = 'text-sm text-muted-foreground transition-all duration-200 hover:text-pink-600 hover:translate-x-0.5';

export default function Footer() {
  return (
    <footer className="relative mt-auto border-t bg-gray-50">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-pink-300 to-transparent" />
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-12 md:grid-cols-4">
        <div>
          <h3 className="mb-3 text-lg font-bold text-pink-600">Petal &amp; Note</h3>
          <p className="text-sm text-muted-foreground">
            Personalized flower gifting platform. Express care through every petal.
          </p>
        </div>
        <div>
          <h4 className="mb-3 font-semibold text-foreground">Quick Links</h4>
          <div className="flex flex-col gap-2">
            <Link href="/shop" className={linkCls}>Shop</Link>
            <Link href="/flower-guide" className={linkCls}>Flower Guide</Link>
            <Link href="/about" className={linkCls}>About Us</Link>
            <Link href="/contact" className={linkCls}>Contact</Link>
          </div>
        </div>
        <div>
          <h4 className="mb-3 font-semibold text-foreground">Shop</h4>
          <div className="flex flex-col gap-2">
            <Link href="/bouquet-builder" className={linkCls}>Build Bouquet</Link>
            <Link href="/instant-gifts" className={linkCls}>Instant Gifts</Link>
          </div>
        </div>
        <div>
          <h4 className="mb-3 font-semibold text-foreground">Support</h4>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <p>contact@petalandnote.com</p>
            <p>+880-1700-000000</p>
          </div>
        </div>
      </div>
      <div className="border-t py-4 text-center text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} Petal &amp; Note. All rights reserved.
      </div>
    </footer>
  );
}
