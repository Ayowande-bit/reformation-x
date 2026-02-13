import React, { useEffect, useState } from "react";

const MENU_ITEMS = [
  "New",
  "Clothing",
  "Dresses",
  "Tops",
  "Jeans",
  "Sweaters",
  "Weddings",
  "Shoes",
  "Accessories",
  "Holiday",
  "Curated",
];

// Dropdown menu content for each navigation item
const DROPDOWN_CONTENT = {
  New: {
    columns: [
      { title: "All New", links: ["New This Week"] },
      { title: "", links: ["New Dresses", "New Tops", "New Denim", "New Sweaters", "New Outerwear", "New Shoes", "New Bags"] },
      { title: "", links: ["The Fall Edit", "Fall Dresses", "The Essentials Edit", "Date Night", "Lace", "Silk", "Polka Dots"] },
    ],
    images: [
      { src: "./images/new1.webp", alt: "The Fall Edit" },
      { src: "./images/new2.webp", alt: "Ref x Camille Rowe" },
    ]
  },
  Clothing: {
    columns: [
      { links: [" All Clothing", "New Clothing", "Bestsellers", "Back in stock"]},
      {links: ["Dresses", "Tops ", "Pants", "Skirts", "Jeans", "Shorts", "Two-Piece Sets", "Jumpsuits"] },
      {  links: ["Sweaters", "Pajamas", "Outerwear", "Loungewear", "Swim", "Socks and Hosiery"] },
      { links: ["Petites", "Extended Sizes"]}
      
    ],
    images:[
      { src: "./images/new3.webp", alt: "Best Seller" },
      { src: "./images/new4.webp", alt: "Two-piece Sets" },
    ]
  },
  Dresses: {
    columns: [
      {  links: [" All Dresses", "New Dresses", "Best of Dresses", "The Ocassion Shop"] },
      { links: ["Long Dresses", "Midi Dresses", "Short Dresses"] },
      {  links: ["Ocassion Dresses", "Fall Dresses", "Knit Dresses", "Silk Dresses", "Linen Dresses"] },
      { links: ["Floral Dresses", "White Dresses", "Black Dresses"]}
    ],
    images: [
      { src: "images/new5.webp", alt: "Floral Dress" },
      { src: "images/new6.webp", alt: "The Ocassion shop" },
    ]
  },
  Tops: {
    columns: [
      {  links: ["All Tops", "New Tops", "Best of Tops",] },
      { links: ["Long Sleeves", "Short Sleeves Tops", "Sleeveless Tops", "Tees", "Button Up Shirts", "Bodysuits"] },
      {links: ["Knit Tops", "Silk Tops", "Linen Tops"] },
    ],
    images: [
      { src: "images/new7.webp", alt: "Knit Tops" },
      { src: "images/new8.webp", alt: "Going Out"},
    ]
  },
  Jeans: {
    columns: [
      { links: [" All Denim", "All Jeans", "New Denim", "Best of Demin", "Ref Jeans Fit Guide"] },
      {  links: ["Straight Leg Jeans", "Wide Leg Jeans", "Relaxed Fit Jeans", "Cropped Jeans",] },
      {  links: ["Denim Dresses", "Denim Jackets", "Denim Tops", "Denim Shirts", "Denim Shorts"] },
    ],
    images: [
      { src: "images/jeans.webp", alt: "Ref x Jean Guide" },
      { src: "images/new9.jpg", alt: "Best Of Demin"}
    ]
  },
  Sweaters: {
    columns: [
      { links: [" All Sweaters", "New Sweaters", "Best of Sweaters"] },
      { links: ["Cardigans", "Pullover Sweaters", "Sweater Dresses", "Sleeveless Sweaters", "Sweatshirts"] },
      { links: ["Cashmere", "Wool", "Cotten"] },
    ],
    images: [
      { src: "images/new10.webp", alt: "Cashere" },
      { src: "images/new11.webp", alt: "Wool"}
    ]
  },
  Weddings: {
    columns: [
      { links: [" All Wedding + Parties", "Bridal Salon"] },
      {  links: ["Wedding Guest Dresses", "Bridal Dresses", "Bridesmaid Dresses", "Ocassion Shoes"] },
      {  links: ["Black Tie", "Bachelorette", "Honeymoon"] },
    ],
    images: [
      { src: "images/bridesmaid.webp", alt: "Bridesmaids" },
      { src: "images/Black Tie.webp", alt: "Black Tie"}
    ]
  },
  Shoes: {
    columns: [
      { links: [" All Shoes", "New Shoes", "Best Shoes"] },
      { links: ["Boots", "Flats", "Heels", "Loafers", "Sandals", "Sneakers"] },
      {  links: ["Knee Boots", "Ankle Boots", "Ballet Flats", "Western Boots", "Suede Boots"] },
    ],
    images: [
      { src: "images/shoe1.webp", alt: "Hot Right Now" },
      { src: "images/shoe2.webp", alt: "Boots" }
    ]
  },
  Accessories: {
    columns: [
      {  links: [" All Bags", " New Bags", "Best of Bags"] },
      {  links: ["Shoulder Bags", "Totes", "Mini Bags", "Bucket Bags"] },
      {  links: ["Everyday Bags", "Ocassion Bags", "Vacation Bags", "Workwear Bags", ] },
      { links: ["All Jewelry", "All Sunglasses", "Socks and Hosiery"]}
    ],
    images: [
      { src: "images/jewelry.webp", alt: "Jewelry" },
      { src: "images/bags.webp", alt: "Bags"}
    ]
  },
  Holiday: {
    columns: [
      {  links: ["All Holiday", "All Sweater", "All Pajamas"] },
      {  links: ["Holiday Dresses", "Holiday Tops", "Party Time", "Ocassions Shoes", "Ocassion Bags", "Accessories"] },
      { links: ["Silk", "Velvet", "Lace"] },
    ],
    images: [
      { src: "images/Holiday1.webp", alt: " All Holiday" },
      { src: "images/Holiday2.webp", alt:"Holiday Dresses"}
    ]
  },
  Curated: {
    columns: [
      {  links: ["Features Edits", "Ref Under €250", "Ref Under €150"] },
      {links: ["Ref x Camillie Rowe ", "Ref x Nara Smith", "Ref x Devon Lee Carlson", "Ref x "] },
      { title: "Collaborations", links: ["Designer Collabs", "Influencer Edits"] },
    ],
    images: [
      { src: "images/gown.webp", alt: "Fall Dresses" },
      { src: "images/gown2.jpg", alt: "Ref x Camillie Rowe" },
    ]
  },
};

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState(null);

  // scroll effect for header compact layout
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 100);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  // determine inner grid columns for dropdowns (some menus have 4 columns)
  const innerColsClass =
    hoveredMenu && DROPDOWN_CONTENT[hoveredMenu] && DROPDOWN_CONTENT[hoveredMenu].columns && DROPDOWN_CONTENT[hoveredMenu].columns.length >= 4
      ? "grid-cols-4"
      : "grid-cols-3";

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
        {/* Top small bar / two-row desktop layout */}
        {!isScrolled ? (
          <>
            {/* DESKTOP: visible on md+ */}
            <div className="hidden md:block">
              <div className="border-b border-gray-200 flex justify-between items-center p-4">
                <div className="logo text-3xl font-bold cursor-pointer">Reformation</div>

                <div className="flex items-center gap-5 text-sm text-black">
                  <a href="#" className="text-gray-900 hover:underline">Sustainability</a>
                  <a href="#" className="text-gray-900 hover:underline">Our stores</a>
                  <a href="#" className="text-gray-900 hover:underline">Sign in</a>

                  {/* icons */}
                  <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.001 4.52853C14.35 2.42 17.98 2.49 20.2426 4.75736C22.5053 7.02472 22.583 10.637 20.4786 12.993L11.9999 21.485L3.52138 12.993C1.41705 10.637 1.49571 7.01901 3.75736 4.75736C6.02157 2.49315 9.64519 2.41687 12.001 4.52853Z" />
                  </svg>

                  <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M7.00488 7.99966V5.99966C7.00488 3.23824 9.24346 0.999664 12.0049 0.999664C14.7663 0.999664 17.0049 3.23824 17.0049 5.99966V7.99966H20.0049C20.5572 7.99966 21.0049 8.44738 21.0049 8.99966V20.9997C21.0049 21.5519 20.5572 21.9997 20.0049 21.9997H4.00488C3.4526 21.9997 3.00488 21.5519 3.00488 20.9997V8.99966C3.00488 8.44738 3.4526 7.99966 4.00488 7.99966H7.00488Z"/>
                  </svg>
                </div>
              </div>

              <div className="relative flex justify-between items-center p-4 border-b">
                <nav className="flex gap-6 font-medium">
                  {MENU_ITEMS.map((item) => (
                    <div
                      key={item}
                      className="relative"
                      onMouseEnter={() => setHoveredMenu(item)}
                      onMouseLeave={() => setHoveredMenu(null)}
                    >
                      <a href="#" className="hover:underline">
                        {item}
                      </a>
                    </div>
                  ))}
                </nav>

                <div className="w-40 flex items-center justify-between">
                  <div className="text-sm pb-1">
                    <input className="mt-2 w-full border-b focus:outline-none focus:ring-0 px-3 py-2 text-sm"
                      placeholder="Search"
                      aria-label="Search" />
                  </div>
                  <svg className="w-5 h-5 border-b border-gray-400 pb-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.031 16.6168L22.3137 20.8995L20.8995 22.3137L16.6168 18.031C15.0769 19.263 13.124 20 11 20C6.032 20 2 15.968 2 11C2 6.032 6.032 2 11 2C15.968 2 20 6.032 20 11C20 13.124 19.263 15.0769 18.031 16.6168Z"/>
                  </svg>
                </div>
              </div>

              {/* Dropdown Menu */}
              {hoveredMenu && DROPDOWN_CONTENT[hoveredMenu] && (
                <div
                  className="absolute left-0 right-0 bg-white border-t border-gray-200 shadow-lg"
                  onMouseEnter={() => setHoveredMenu(hoveredMenu)}
                  onMouseLeave={() => setHoveredMenu(null)}
                >
                  <div className="max-w-7xl mx-auto p-6">
                    <div className="grid grid-cols-12 gap-4">
                      {/* Text columns */}
                      <div className={`col-span-8 grid ${innerColsClass} gap-4`}>
                        {DROPDOWN_CONTENT[hoveredMenu].columns.map((column, idx) => (
                          <div key={idx}>
                            {column.title && (
                              <h3 className="font-semibold mb-3">{column.title}</h3>
                            )}
                            <ul className="space-y-0.5">
                              {column.links.map((link, linkIdx) => (
                                <li key={linkIdx}>
                                  <a href="#" className="text-sm leading-tight text-gray-700 pb-0.5 border-b border-transparent hover:border-current transition-colors">
                                    {link}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>

                      {/* Image columns */}
                        <div className="col-span-4 grid grid-cols-2 gap-4">
                        {DROPDOWN_CONTENT[hoveredMenu].images.map((image, idx) => (
                          <div key={idx} className="relative group cursor-pointer">
                            <img
                              src={image.src}
                              alt={image.alt}
                              className="w-full h-64 object-cover"
                            />
                            <br></br>
                            <br></br>
                            <div className="absolute bottom-0 left-0 right-0 bg-gray-900 bg-opacity-50 text-white p-2 text-sm text-center">
                              {image.alt}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* MOBILE: top bar */}
            <div className="md:hidden border-b border-gray-200 flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <button
                  aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                  aria-expanded={isMobileMenuOpen}
                  onClick={() => setIsMobileMenuOpen((s) => !s)}
                  className="p-2 rounded-md hover:bg-gray-100"
                >
                  <svg className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3 4H21V6H3V4ZM3 11H21V13H3V11ZM3 18H21V20H3V18Z" />
                  </svg>
                </button>

                <svg className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4 22C4 17.5817 7.58172 14 12 14C16.4183 14 20 17.5817 20 22H18C18 18.6863 15.3137 16 12 16C8.68629 16 6 18.6863 6 22H4Z"/>
                  <path d="M12 13C8.685 13 6 10.315 6 7C6 3.685 8.685 1 12 1C15.315 1 18 3.685 18 7C18 10.315 15.315 13 12 13Z"/>
                </svg>
              </div>

              <div className="logo text-xl font-bold cursor-pointer">Reformation</div>

              <div className="flex items-center gap-3">
                <svg className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.031 16.6168L22.3137 20.8995L20.8995 22.3137L16.6168 18.031C15.0769 19.263 13.124 20 11 20C6.032 20 2 15.968 2 11C2 6.032 6.032 2 11 2C15.968 2 20 6.032 20 11C20 13.124 19.263 15.0769 18.031 16.6168Z"/>
                </svg>
                <svg className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7.00488 7.99966V5.99966C7.00488 3.23824 9.24346 0.999664 12.0049 0.999664C14.7663 0.999664 17.0049 3.23824 17.0049 5.99966V7.99966H20.0049C20.5572 7.99966 21.0049 8.44738 21.0049 8.99966V20.9997C21.0049 21.5519 20.5572 21.9997 20.0049 21.9997H4.00488C3.4526 21.9997 3.00488 21.5519 3.00488 20.9997V8.99966C3.00488 8.44738 3.4526 7.99966 4.00488 7.99966H7.00488Z"/>
                </svg>
              </div>
            </div>
          </>
        ) : (
          /* SCROLLED (compact) header */
          <>
            {/* Desktop compact */}
            <div className="hidden md:block border-b border-gray-200">
              <div className="relative flex items-center justify-between py-3 px-4">
                <div className="flex items-center gap-8">
                  <div className="logo text-lg font-bold cursor-pointer">Reformation</div>

                  <nav className="flex gap-5 text-sm font-medium">
                    {MENU_ITEMS.map((item) => (
                      <div
                        key={item}
                        className="relative"
                        onMouseEnter={() => setHoveredMenu(item)}
                        onMouseLeave={() => setHoveredMenu(null)}
                      >
                        <a href="#" className="hover:underline">
                          {item}
                        </a>
                      </div>
                    ))}
                  </nav>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-32 border-b flex items-center justify-between text-sm pb-1">
                    <div>Search</div>
                    <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.031 16.6168L22.3137 20.8995L20.8995 22.3137L16.6168 18.031C15.0769 19.263 13.124 20 11 20C6.032 20 2 15.968 2 11C2 6.032 6.032 2 11 2C15.968 2 20 6.032 20 11C20 13.124 19.263 15.0769 18.031 16.6168Z"/>
                    </svg>
                  </div>

                  <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M7.00488 7.99966V5.99966C7.00488 3.23824 9.24346 0.999664 12.0049 0.999664C14.7663 0.999664 17.0049 3.23824 17.0049 5.99966V7.99966H20.0049C20.5572 7.99966 21.0049 8.44738 21.0049 8.99966V20.9997C21.0049 21.5519 20.5572 21.9997 20.0049 21.9997H4.00488C3.4526 21.9997 3.00488 21.5519 3.00488 20.9997V8.99966C3.00488 8.44738 3.4526 7.99966 4.00488 7.99966H7.00488Z"/>
                  </svg>
                </div>

                {/* Dropdown Menu for scrolled state */}
                {hoveredMenu && DROPDOWN_CONTENT[hoveredMenu] && (
                  <div
                    className="absolute left-0 right-0 top-full bg-white border-t border-gray-200 shadow-lg"
                    onMouseEnter={() => setHoveredMenu(hoveredMenu)}
                    onMouseLeave={() => setHoveredMenu(null)}
                  >
                    <div className="max-w-7xl mx-auto p-8">
                      <div className="grid grid-cols-12 gap-8">
                        <div className={`col-span-8 grid ${innerColsClass} gap-8`}>
                          {DROPDOWN_CONTENT[hoveredMenu].columns.map((column, idx) => (
                            <div key={idx}>
                              {column.title && (
                                <h3 className="font-semibold mb-3">{column.title}</h3>
                              )}
                              <ul className="space-y-2">
                                {column.links.map((link, linkIdx) => (
                                  <li key={linkIdx}>
                                    <a href="#" className="text-sm text-gray-700 hover:underline">
                                      {link}
                                    </a>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>

                        <div className="col-span-4 grid grid-cols-2 gap-2">
                          {DROPDOWN_CONTENT[hoveredMenu].images.map((image, idx) => (
                            <div key={idx} className="relative group cursor-pointer">
                              <img
                                src={image.src}
                                alt={image.alt}
                                className="w-full h-40 object-cover"
                              />
                              <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white p-2 text-sm text-center">
                                {image.alt}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Mobile compact */}
            <div className="md:hidden border-b border-gray-200 flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <button
                  aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                  aria-expanded={isMobileMenuOpen}
                  onClick={() => setIsMobileMenuOpen((s) => !s)}
                  className="p-2 rounded-md hover:bg-gray-100"
                >
                  <svg className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3 4H21V6H3V4ZM3 11H21V13H3V11ZM3 18H21V20H3V18Z" />
                  </svg>
                </button>

                <svg className="w-6 h-6 " xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4 22C4 17.5817 7.58172 14 12 14C16.4183 14 20 17.5817 20 22H18C18 18.6863 15.3137 16 12 16C8.68629 16 6 18.6863 6 22H4Z"/>
                  <path d="M12 13C8.685 13 6 10.315 6 7C6 3.685 8.685 1 12 1C15.315 1 18 3.685 18 7C18 10.315 15.315 13 12 13Z"/>
                </svg>
              </div>

              <div className="logo text-xl font-bold cursor-pointer">Reformation</div>

              <div className="flex items-center gap-3">
                <svg className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.031 16.6168L22.3137 20.8995L20.8995 22.3137L16.6168 18.031C15.0769 19.263 13.124 20 11 20C6.032 20 2 15.968 2 11C2 6.032 6.032 2 11 2C15.968 2 20 6.032 20 11C20 13.124 19.263 15.0769 18.031 16.6168Z"/>
                </svg>

               <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M7.00488 7.99966V5.99966C7.00488 3.23824 9.24346 0.999664 12.0049 0.999664C14.7663 0.999664 17.0049 3.23824 17.0049 5.99966V7.99966H20.0049C20.5572 7.99966 21.0049 8.44738 21.0049 8.99966V20.9997C21.0049 21.5519 20.5572 21.9997 20.0049 21.9997H4.00488C3.4526 21.9997 3.00488 21.5519 3.00488 20.9997V8.99966C3.00488 8.44738 3.4526 7.99966 4.00488 7.99966H7.00488ZM7.00488 9.99966H5.00488V19.9997H19.0049V9.99966H17.0049V11.9997H15.0049V9.99966H9.00488V11.9997H7.00488V9.99966ZM9.00488 7.99966H15.0049V5.99966C15.0049 4.34281 13.6617 2.99966 12.0049 2.99966C10.348 2.99966 9.00488 4.34281 9.00488 5.99966V7.99966Z"></path></svg>
              </div>
            </div>
          </>
        )}
      </header>

      {/* Mobile Menu: backdrop + sliding panel */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-300 ${
          isMobileMenuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!isMobileMenuOpen}
      >
        <div
          className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${
            isMobileMenuOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setIsMobileMenuOpen(false)}
        />

        <aside
          className={`absolute left-0 top-0 bottom-0 w-72 max-w-full bg-white shadow-xl transform transition-transform duration-300 ${
            isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
          aria-label="Mobile menu"
        >
          <div className="flex items-center justify-between p-4 border-b">
            <div className="text-lg font-bold">Menu</div>
            <button
              aria-label="Close menu"
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 rounded-md hover:bg-gray-100"
            >
              ✕
            </button>
          </div>

          <nav className="flex flex-col p-4 space-y-3">
            {MENU_ITEMS.map((item) => (
              <a
                key={item}
                href="#"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-gray-800 hover:underline"
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="p-4 border-t">
            <div className="text-sm">Search</div>
            <input
              className="mt-2 w-full border rounded px-3 py-2 text-sm"
              placeholder="Search"
              aria-label="Search"
            />
          </div>
        </aside>
      </div>
    </>
  );
};

export default Header;