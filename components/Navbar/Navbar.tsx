import React from 'react';

export interface NavbarProps {
  brand?: React.ReactNode;
  links: { label: string; href: string }[];
}

export const Navbar: React.FC<NavbarProps> = ({ brand, links }) => (
  <nav className="oclui-navbar">
    {brand && <div className="oclui-navbar-brand">{brand}</div>}
    <ul className="oclui-navbar-links">
      {links.map(link => (
        <li key={link.href}><a href={link.href}>{link.label}</a></li>
      ))}
    </ul>
  </nav>
);
