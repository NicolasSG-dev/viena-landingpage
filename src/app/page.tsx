export default function Home() {
  return (
    <div className="w-full flex flex-col">
      {/* Hero — hijo */}
      <div className="w-full min-h-screen bg-[url('/assets/headerback.jpg')] bg-cover bg-center flex flex-col items-center justify-start pt-60 md:pt-48">
        <div className="max-w-lg md:max-w-2xl justify-items-center flex flex-col items-center p-4 px-6 rounded-lg">
          <p className="text-white font-medium text-base md:text-3xl tracking-widest">
            PANADERIA Y PASTELERIA
          </p>
          <h1 className="text-white font-display font-bold text-5xl md:text-6xl leading-tigh mt-8">
            Pan Tolima
          </h1>
          <p className="text-center text-white text-xl md:text-2xl mt-16 font-sans tracking-wide">
            Horneamos con pasión cada día, usando recetas tradicionales e
            ingredientes de la más alta calidad.
          </p>
          <button className="mt-16 p-3 rounded-2xl text-white text-lg bg-amber-500 hover:bg-amber-600 transition-colors duration-300">
            Ver productos
          </button>
        </div>
      </div>
      <div className="w-full bg-[#f8f5f2] text-center px-12 py-16 flex flex-col items-center justify-center space-y-6">
        <img
          src="/assets/wheat-harvest-svgrepo-com (1).svg"
          alt="Espiga de trigo"
          className="w-8"
        />
        <h1 className="text-bark-900 font-display font-medium text-3xl">
          Nuestra Historia
        </h1>
        <p className="text-[#817065]">
          Desde hace más de 20 años, nuestra familia ha dedicado cada amanecer a
          crear pan artesanal con masa madre, harinas seleccionadas y el cariño
          que solo se encuentra en las tradiciones de antaño. Cada pieza que
          sale de nuestro horno lleva consigo el sabor de la autenticidad.
        </p>
      </div>
      <div className="w-full bg-[#f2eee9] text-center px-12 py-16 flex flex-col items-center justify-center">
        <span className="text-bark-900 font-display font-medium text-3xl pb-4">
          Nuestros productos
        </span>
        <p className="text-[#817065]">
          Elaborados cada mañana con ingredientes frescos y recetas de tradición
          familiar.
        </p>
        {/* Productos */}
        <div className="space-y-10 pt-10">
          {/* Pan */}
          <div className="rounded-xl bg-[#f8f5f2] w-full shadow-lg text-left pb-6">
            <img
              src="/assets/pan.jpg"
              alt="pan"
              className="w-full rounded-t-2xl"
            />
            <p className="ml-3 mt-3 text-lg text-bark-900 font-display tracking-wide font-semibold">
              Pandería
            </p>
            <p className="ml-3 text-xs text-[#817065] mt-1">
              Masa madre fermentada 24 horas, corteza crujiente y miga
              esponjosa.
            </p>
          </div>
          {/* Pastelería */}
          <div className="rounded-xl bg-[#f8f5f2] w-full shadow-lg text-left pb-6">
            <img
              src="/assets/pasteleria.png"
              alt="pan"
              className="w-full rounded-t-2xl"
            />
            <p className="ml-3 mt-3 text-lg text-bark-900 font-display tracking-wide font-semibold">
              Pastelería
            </p>
            <p className="ml-3 text-xs text-[#817065] mt-1">
              Elaborados con ingredientes frescos y decorados a mano con
              delicadeza.
            </p>
          </div>
          
        </div>
        <h1>Hello world</h1>
      </div>
      <h1>Hello world</h1>
      <h1>Hello world</h1>
      <h1>Hello world</h1>
      <h1>Hello world</h1>
      <h1>Hello world</h1>
      <h1>Hello world</h1>
      <h1>Hello world</h1>
      <h1>Hello world</h1>
      <h1>Hello world</h1>
      <h1>Hello world</h1>
      <h1>Hello world</h1>
      <h1>Hello world</h1>
      <h1>Hello world</h1>
      <h1>Hello world</h1>
      <h1>Hello world</h1>
      <h1>Hello world</h1>
      <h1>Hello world</h1>
      <h1>Hello world</h1>
      <h1>Hello world</h1>
      <h1>Hello world</h1>
      <h1>Hello world</h1>
      <h1>Hello world</h1>
      <h1>Hello world</h1>
      <h1>Hello world</h1>
      <h1>Hello world</h1>
      <h1>Hello world</h1>
    </div>
  );
}
