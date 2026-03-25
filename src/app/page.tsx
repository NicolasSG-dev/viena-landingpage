import Image from "next/image";
import { ProductCarousel } from "@/src/components/sections/ProductCarousel";
import { ExploreProductsModal } from "@/src/components/sections/ExploreProductsModal";

const PRODUCTS = [
  {
    img: "/assets/pan.webp",
    title: "Panadería",
    description:
      "Masa madre fermentada 24 horas, corteza crujiente y miga esponjosa.",
  },
  {
    img: "/assets/pasteleria.webp",
    title: "Pastelería",
    description:
      "Elaborados con ingredientes frescos y decorados a mano con delicadeza.",
  },
  {
    img: "/assets/hojaldre.webp",
    title: "Hojaldre",
    description:
      "Capas finas y mantecosas, horneados a la perfección para un sabor irresistible.",
  },
  {
    img: "/assets/desayunos.webp",
    title: "Desayunos",
    description:
      "Una selección deliciosa de panes y pasteles para comenzar tu día con.",
  },
  {
    img: "/assets/desayunos.webp",
    title: "Desayunos",
    description:
      "Una selección deliciosa de panes y pasteles para comenzar tu día con.",
  },
  {
    img: "/assets/desayunos.webp",
    title: "Desayunos",
    description:
      "Una selección deliciosa de panes y pasteles para comenzar tu día con.",
  },
  {
    img: "/assets/desayunos.webp",
    title: "Desayunos",
    description:
      "Una selección deliciosa de panes y pasteles para comenzar tu día con.",
  },
  {
    img: "/assets/desayunos.webp",
    title: "Desayunos",
    description:
      "Una selección deliciosa de panes y pasteles para comenzar tu día con.",
  },
];

export default function Home() {
  return (
    <div className="w-full flex flex-col">
      {/* ── Hero ── */}
      <section
        id="inicio"
        className="w-full min-h-screen bg-[url('/assets/headerback.webp')] bg-cover bg-center flex flex-col items-center justify-start pt-48 px-8 md:pt-40"
      >
        <div className="max-w-lg md:max-w-2xl flex flex-col items-center text-center p-4">
          <p className="text-white font-medium text-base md:text-xl mb-4 tracking-widest uppercase">
            PANADERIA Y PASTELERIA
          </p>
          <img src="/assets/logo.webp" alt="" className="w-56 h-56 rounded-full hover:scale-110 transition-all duration-300" />
          <p className="text-white text-lg md:text-2xl mt-8 font-sans tracking-wide leading-relaxed opacity-90">
            Horneamos con pasión cada día, usando recetas tradicionales e
            ingredientes de la más alta calidad.
          </p>
          <a
            href="#productos"
            className="mt-12 px-8 py-3 rounded-2xl text-white text-lg bg-amber-500 hover:bg-amber-600 active:scale-95 transition-all duration-300 shadow-lg"
          >
            Ver productos
          </a>
        </div>
      </section>

      {/* ── Historia ── */}
      <section
        id="nosotros"
        className="w-full bg-[#f8f5f2] text-center px-8 md:px-24 py-32 flex flex-col items-center justify-center space-y-6"
      >
        <Image
          src="/assets/wheat-harvest-svgrepo-com (1).svg"
          alt="Espiga de trigo"
          width={32}
          height={32}
        />
        <h2 className="text-bark-900 font-display font-semibold text-3xl md:text-4xl">
          Nuestra Historia
        </h2>
        <p className="text-[#817065] max-w-2xl text-base md:text-lg leading-relaxed">
          Desde hace más de 20 años, nuestra familia ha dedicado cada amanecer a
          crear pan artesanal con masa madre, harinas seleccionadas y el cariño
          que solo se encuentra en las tradiciones de antaño. Cada pieza que
          sale de nuestro horno lleva consigo el sabor de la autenticidad.
        </p>
      </section>

      {/* ── Productos ── */}
      <section
        id="productos"
        className="w-full bg-[#f2eee9] text-center px-8 md:px-20 py-40 md:py-32 flex flex-col items-center justify-center"
      >
        <h2 className="text-bark-900 font-display font-semibold text-3xl md:text-4xl">
          Nuestros Productos
        </h2>
        <p className="text-[#817065] mt-3 mb-10 max-w-lg">
          Elaborados cada mañana con ingredientes frescos y recetas de tradición
          familiar.
        </p>

        <ExploreProductsModal />

        <ProductCarousel products={PRODUCTS} />
      </section>
    </div>
  );
}
