import { NavLink } from "react-router";
import { useState } from "react";
import { FaInstagram, FaYoutube, FaTiktok } from "react-icons/fa";
import Logo from "./Logo";

import GameList from "./GameList";

const links = [
    { to: "/", label: "Blog" },
    { to: "/games", label: "Games" },
    { to: "/Merchendise", label: "Merchendise" },
    { to: "/about", label: "About" },
];

const socials = [
    { href: "https://www.youtube.com/@kryda_np", label: "YouTube", icon: FaYoutube, hover: "hover:text-youtube" },
    { href: "https://www.instagram.com/kryda.np", label: "Instagram", icon: FaInstagram, hover: "hover:text-instagram" },
    { href: "https://www.tiktok.com/@krydastudio", label: "TikTok", icon: FaTiktok, hover: "hover:text-tiktok" },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-semibold uppercase tracking-widest py-1 border-b-2 transition-colors ${
        isActive ? "text-nav-text border-accent" : "text-nav-text/75 border-transparent hover:text-nav-text hover:border-accent/50"
    }`;

function Navbar() {
    const [gamesOpen , setGamesOpen] = useState(false);
    return (
        <header className="sticky top-0 z-50 bg-nav-bg/95 backdrop-blur border-b border-nav-border">
            <nav className="flex items-center h-20 px-4 md:px-8">
                {/* Logo takes the first third, so the links start at 1/3 of the width */}
                <div className="w-1/3 shrink-0">
                    <NavLink to="/" className="inline-flex items-center gap-3">
                        <Logo className="h-14 w-14" />
                        <span className="hidden lg:inline text-nav-text font-extrabold tracking-[0.25em]">
                            KRYDA <span className="text-accent">STUDIO</span>
                        </span>
                    </NavLink>
                </div>

                <div className="flex items-center gap-4 md:gap-8">
                    {links.map((l ) => (
                        l.to === "/games" ? (
                            <div key={l.to} className="relative flex" onMouseEnter={() => setGamesOpen(true)} onMouseLeave={() => setGamesOpen(false)}>
                                <NavLink key={l.to} to={l.to} className={linkClass} onClick={() => setGamesOpen(false)}>
                                    {l.label}
                                </NavLink>
                                {gamesOpen && <GameList />}
                            </div>
                        ) : l.to === "/Merchendise" ? (
                            <NavLink key={l.to} to={l.to} className={linkClass}>
                                {l.label}
                            </NavLink>
                        ) : (
                        <NavLink key={l.to} to={l.to} end={l.to === "/"} className={linkClass}>
                            {l.label}
                        </NavLink>
                    )))}
                </div>

                <div className="ml-auto flex items-center gap-4 md:gap-5 text-xl text-nav-text">
                    {socials.map(({ href, label, icon: Icon, hover }) => (
                        <a
                            key={label}
                            href={href}
                            target="_blank" 
                            rel="noopener noreferrer"
                            aria-label={label}
                            className={`transition-colors ${hover}`}
                        >
                            <Icon />
                        </a>
                    ))}
                </div>
            </nav>
        </header>
    );
}

export default Navbar;
