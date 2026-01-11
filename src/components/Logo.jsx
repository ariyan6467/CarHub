import React from 'react';
import { NavLink } from 'react-router';

const Logo = () => {
    return (
        <div>
            <NavLink
          to="/"
          className="font-serif text-2xl tracking-tighter text-white hover:text-lux-gold transition-colors duration-300"
        >
          CARHUB<span className="text-lux-gold">.</span>
        </NavLink>
        </div>
    );
};

export default Logo;