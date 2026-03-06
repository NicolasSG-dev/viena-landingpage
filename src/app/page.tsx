export default function Home() {
  return (
    <div className="w-full flex flex-col">
      {/* Hero — hijo */}
      <div className="w-full min-h-screen bg-[url('/assets/headerback.jpg')] bg-cover bg-center flex flex-col items-center justify-start pt-60 md:pt-48">
        <div className="max-w-lg md:max-w-2xl justify-items-center flex flex-col items-center p-4 rounded-lg space-y-10">
          <h1 className="text-white font-medium text-2xl md:text-3xl">
            Panadería y Pastelería
          </h1>
          <img src="/assets/logo.png" alt="Logo Pan Tolima" />
          <p className="mt-4 text-center text-white text-xl md:text-2xl">
            Horneamos con pasión cada día, usando recetas tradicionales e
            ingredientes de la más alta calidad.
          </p>
          <button className="p-4 rounded-2xl text-white text-xl bg-amber-500 hover:bg-amber-600 transition-colors duration-300">
            Ver productos
          </button>
        </div>
      </div>

      <h1>Hello world</h1>
    </div>
  );
}
