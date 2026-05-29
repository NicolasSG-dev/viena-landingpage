"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";

type Category = "Panes" | "Pasteles" | "Desayunos" | "Hojaldre" | "Dulces";

interface ProductItem {
  name: string;
  description: string;
  image: string;
  price: string;
}

const CATEGORY_ORDER: Category[] = [
  "Panes",
  "Pasteles",
  "Desayunos",
  "Hojaldre",
  "Dulces",
];

const PRODUCTS_BY_CATEGORY: Record<Category, ProductItem[]> = {
  Panes: [
    {
      name: "Pan Campesino",
      description: "Masa madre, corteza dorada y miga suave.",
      image: "/assets/pan.webp",
      price: "$4.500",
    },
    {
      name: "Baguette Artesanal",
      description: "Fermentacion lenta y horneado crujiente.",
      image: "/assets/pan.webp",
      price: "$5.000",
    },
  ],
  Pasteles: [
    {
      name: "Pastel de Chocolate",
      description: "Bizcocho humedo con cobertura cremosa.",
      image: "/assets/pasteleria.webp",
      price: "$8.500",
    },
    {
      name: "Tarta de Frutos Rojos",
      description: "Crema suave y frutas frescas de temporada.",
      image: "/assets/pasteleria.webp",
      price: "$9.000",
    },
  ],
  Desayunos: [
    {
      name: "Combo Tradicional",
      description: "Pan recien horneado, cafe y jugo natural.",
      image: "/assets/desayunos.webp",
      price: "$12.000",
    },
    {
      name: "Brunch Viena",
      description: "Huevos, mini hojaldre y bebida caliente.",
      image: "/assets/desayunos.webp",
      price: "$14.500",
    },
  ],
  Hojaldre: [
    {
      name: "Croissant de Mantequilla",
      description: "Capas ligeras con aroma intenso a mantequilla.",
      image: "/assets/hojaldre.webp",
      price: "$5.500",
    },
    {
      name: "Palito de Queso",
      description: "Hojaldre dorado relleno de queso fundido.",
      image: "/assets/hojaldre.webp",
      price: "$6.000",
    },
  ],
  Dulces: [
    {
      name: "Alfajor Casero",
      description: "Galleta suave rellena con dulce de leche.",
      image: "/assets/pasteleria.webp",
      price: "$3.800",
    },
    {
      name: "Canela Roll",
      description: "Espiral de canela con glaseado ligero.",
      image: "/assets/pasteleria.webp",
      price: "$4.200",
    },
  ],
};

export function ExploreProductsModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [animateIn, setAnimateIn] = useState(false);
  const [activeCategory, setActiveCategory] = useState<Category>("Panes");
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(false);
  const tabsRef = useRef<HTMLDivElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const MODAL_ANIM_MS = 220;

  const openModal = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setIsOpen(true);
    setAnimateIn(false);
    // Al siguiente frame aplicamos las clases para que se dispare la transición.
    requestAnimationFrame(() => setAnimateIn(true));
  };

  const closeModal = () => {
    if (!isOpen) return;

    setAnimateIn(false);
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);

    closeTimerRef.current = window.setTimeout(() => {
      setIsOpen(false);
      closeTimerRef.current = null;
    }, MODAL_ANIM_MS);
  };

  const products = useMemo(
    () => PRODUCTS_BY_CATEGORY[activeCategory],
    [activeCategory],
  );

  const updateArrows = () => {
    const node = tabsRef.current;
    if (!node) return;

    const { scrollLeft, scrollWidth, clientWidth } = node;
    setShowLeftArrow(scrollLeft > 6);
    setShowRightArrow(scrollLeft + clientWidth < scrollWidth - 6);
  };

  useEffect(() => {
    if (!isOpen) return;
    updateArrows();
    const onResize = () => updateArrows();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  const scrollTabs = (direction: "left" | "right") => {
    const node = tabsRef.current;
    if (!node) return;

    const amount = Math.max(node.clientWidth * 0.6, 140);
    node.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        className="mb-10 inline-flex items-center justify-center rounded-2xl bg-amber-500 px-6 py-3 text-base font-medium text-white shadow-lg transition-all duration-500 hover:bg-amber-600 active:scale-95"
      >
        Explorar productos
      </button>

      {isOpen && (
        <div
          className={`fixed inset-0 z-[70] flex items-end justify-center bg-black/55 p-0 md:items-center md:p-6 transition-opacity duration-200 ${
            animateIn ? "opacity-100" : "opacity-0"
          }`}
          onClick={closeModal}
        >
          <div
            className={`relative flex h-[88vh] w-full flex-col rounded-t-2xl bg-[#f8f5f2] p-4 shadow-2xl transition-all duration-200 ease-out md:h-auto md:max-h-[86vh] md:max-w-5xl md:rounded-2xl md:p-6 ${
              animateIn
                ? "translate-y-0 opacity-100 md:scale-100"
                : "translate-y-6 opacity-0 md:translate-y-4 md:scale-95"
            }`}
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            <button
              type="button"
              onClick={closeModal}
              className="absolute right-3 top-3 rounded-full p-2 text-bark-900 transition-colors hover:bg-black/10"
              aria-label="Cerrar modal de productos"
            >
              <X size={20} />
            </button>

            <h3 className="mb-4 mt-1 pr-10 text-left font-display text-2xl font-semibold text-bark-900 md:text-3xl">
              Productos
            </h3>

            <div className="relative mb-5">
              <div
                ref={tabsRef}
                onScroll={updateArrows}
                className="scrollbar-hide flex w-full gap-2 overflow-x-auto pb-1"
              >
                {CATEGORY_ORDER.map((category) => {
                  const isActive = category === activeCategory;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      className={`min-w-[130px] flex-1 rounded-xl px-3 py-2 text-sm font-medium transition-colors md:text-base ${
                        isActive
                          ? "bg-amber-500 text-white"
                          : "bg-white text-bark-900 hover:bg-amber-100"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              {showLeftArrow && (
                <button
                  type="button"
                  onClick={() => scrollTabs("left")}
                  className="absolute left-0 top-1/2 -translate-y-1/2 rounded-full bg-white/95 p-1.5 text-bark-900 shadow-md"
                  aria-label="Desplazar categorias a la izquierda"
                >
                  <ChevronLeft size={18} />
                </button>
              )}

              {showRightArrow && (
                <button
                  type="button"
                  onClick={() => scrollTabs("right")}
                  className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full bg-white/95 p-1.5 text-bark-900 shadow-md"
                  aria-label="Desplazar categorias a la derecha"
                >
                  <ChevronRight size={18} />
                </button>
              )}
            </div>

            <div className="grid flex-1 grid-cols-1 gap-4 overflow-y-auto pb-2 sm:grid-cols-2">
              {products.map((product) => (
                <article
                  key={product.name}
                  className="overflow-hidden rounded-2xl bg-white shadow-sm"
                >
                  <div className="relative h-40 w-full">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <div className="mb-1 flex items-center justify-between gap-3">
                      <h4 className="font-display text-lg font-semibold text-bark-900">
                        {product.name}
                      </h4>
                      <span className="text-sm font-semibold text-amber-700">
                        {product.price}
                      </span>
                    </div>
                    <p className="text-sm text-left leading-relaxed text-[#817065]">
                      {product.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
