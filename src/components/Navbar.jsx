
"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/data/navigation";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState(null);

    const navbarRef = useRef(null);
    const pathname = usePathname();
    const isHomePage = pathname === "/";

    // Close navigation menus
    function closeMenus() {
        setIsMenuOpen(false);
        setOpenDropdown(null);
    }

    // Toggle mobile navigation
    function toggleMenu() {
        setIsMenuOpen(previous => !previous);
        setOpenDropdown(null);
    }

    // Toggle individual dropdown
    function toggleDropdown(id) {
        setOpenDropdown(previous =>
            previous === id ? null : id
        );
    }

    // Sticky navbar scroll behavior
    useEffect(() => {
        if (!isHomePage) return;

        const masthead = document.getElementById("masthead");

        if (!masthead) return;

        function updateNavbar() {
            const mastheadBottom =
                masthead.getBoundingClientRect().bottom;

            setIsScrolled(mastheadBottom <= 0);
        }

        updateNavbar();

        window.addEventListener("scroll", updateNavbar, {
            passive: true,
        });

        window.addEventListener("resize", updateNavbar);
        window.addEventListener("load", updateNavbar);

        return () => {
            window.removeEventListener("scroll", updateNavbar);
            window.removeEventListener("resize", updateNavbar);
            window.removeEventListener("load", updateNavbar);
        };
    }, [isHomePage]);


    // Outside click and keyboard behavior
    useEffect(() => {
        function handleOutsideClick(event) {
            if (!event.target.closest(".nav-dropdown")) {
                setOpenDropdown(null);
            }

            if (!navbarRef.current?.contains(event.target)) {
                setIsMenuOpen(false);
            }
        }

        function handleEscape(event) {
            if (event.key === "Escape") {
                const activeToggle =
                    navbarRef.current?.querySelector(
                        ".nav-dropdown.is-open .dropdown-toggle"
                    );

                const menuToggle =
                    navbarRef.current?.querySelector(".menu-toggle");

                setOpenDropdown(null);
                setIsMenuOpen(false);

                if (menuToggle?.getClientRects().length) {
                    menuToggle.focus();
                } else {
                    activeToggle?.focus();
                }
            }
        }

        const mediaQuery = window.matchMedia("(max-width: 900px)");

        function handleBreakpointChange() {
            setIsMenuOpen(false);
            setOpenDropdown(null);
        }

        document.addEventListener("click", handleOutsideClick);
        document.addEventListener("keydown", handleEscape);

        mediaQuery.addEventListener(
            "change",
            handleBreakpointChange
        );

        return () => {
            document.removeEventListener("click", handleOutsideClick);
            document.removeEventListener("keydown", handleEscape);

            mediaQuery.removeEventListener(
                "change",
                handleBreakpointChange
            );
        };
    }, []);

    return (
        <nav
            ref={navbarRef}
            id="navbar"
            className={`navbar ${isScrolled || !isHomePage ? "scrolled" : ""}`}
            aria-label="Main navigation"
        >
            {/* Compact Logo */}
            <Link
                href="/"
                className="navbar-brand"
                aria-label="IT-SPAC Home"
                onClick={closeMenus}
            >
                <img
                    src="/images/it-spac-transparent.png"
                    alt="IT-SPAC Logo"
                />
            </Link>

            {/* Mobile Menu Toggle */}
            <button
                type="button"
                className="menu-toggle"
                id="menu-toggle"
                aria-label="Toggle navigation"
                aria-controls="nav-links"
                aria-expanded={isMenuOpen}
                onClick={toggleMenu}
            >
                <i
                    className={`fa-solid ${
                        isMenuOpen ? "fa-xmark" : "fa-bars"
                    }`}
                    aria-hidden="true"
                />
            </button>

            {/* Navigation Links */}
            <ul
                id="nav-links"
                className={`nav-links ${isMenuOpen ? "open" : ""}`}
            >
                {navigation.map(menu => (
                    <li
                        key={menu.id}
                        className={`nav-dropdown ${
                            openDropdown === menu.id ? "is-open" : ""
                        }`}
                    >
                        <button
                            type="button"
                            className="nav-link dropdown-toggle"
                            aria-expanded={openDropdown === menu.id}
                            aria-controls={`${menu.id}-dropdown`}
                            onClick={() => toggleDropdown(menu.id)}
                        >
                            {menu.label}

                            <i
                                className="fa-solid fa-chevron-down"
                                aria-hidden="true"
                            />
                        </button>

                        <ul
                            className="dropdown-menu"
                            id={`${menu.id}-dropdown`}
                        >
                            {menu.items.map(item => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="dropdown-item"
                                        aria-current={
                                            pathname === item.href
                                                ? "page"
                                                : undefined
                                        }
                                        onClick={closeMenus}
                                    >
                                        <span className="dropdown-title">
                                            {item.title}
                                        </span>

                                        <span className="dropdown-description">
                                            {item.description}
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </li>
                ))}

                {/* About */}
                <li>
                    <Link
                        href="/about"
                        className={`nav-link ${
                            pathname === "/about" ? "active" : ""
                        }`}
                        aria-current={
                            pathname === "/about" ? "page" : undefined
                        }
                        onClick={closeMenus}
                    >
                        About
                    </Link>
                </li>

                {/* Primary CTA */}
                <li>
                    <Link
                        href="/tools/pilot"
                        className="contact-btn"
                        onClick={closeMenus}
                    >
                        Start a 72-Hour Pilot
                    </Link>
                </li>
            </ul>
        </nav>
    );
}
