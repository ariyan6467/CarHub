import React from 'react';
import Link from 'next/link';

const Logo = () => {
  return (
    <div>
      <Link
        href="/"
        className="font-serif text-2xl tracking-tighter text-white hover:text-lux-gold transition-colors duration-300"
      >
        CARHUB<span className="text-lux-gold">.</span>
      </Link>
    </div>
  );
};

export default Logo;