import { Phone, Mail, Map, MapPin, Clock } from "lucide-react";

export function Footer() {
  return (
    <div className="bg-[#f2eee9]">
      <div className="w-full bg-[#eab863] h-10 flex items-center justify-center rounded-tl-3xl rounded-tr-3xl ">
        <div className="bg-[#e3b667] size-32 rounded-full flex items-center justify-center [box-shadow:inset_0_2px_10px_rgba(0,0,0,0.3)]">
          <img
            src="/assets/mono.png"
            alt="logo-footer"
            className="w-32 h-24 rounded-full [mask-image:linear-gradient(to_bottom,black_50%,transparent)]"
          />
        </div>
      </div>
      <footer
        id="contacto"
        className="bg-gray-300 pt-10 pb-6 flex justify-center "
      >
        <div className="w-fit rounded-3xl flex flex-col md:flex-row md:text-start md:items-start text-center gap-10 p-5">
          <div>
            <p className="mb-3 text-gray-600 text-xl font-sans font-semibold leading-relaxed tracking-wide">
              CONTACTANOS
            </p>
            {/* Columna 1 — Contacto */}
            <div className="flex flex-col gap-3">
              <div className="flex bg-gray-100 rounded-lg p-1 text-gray-600 items-center gap-0.5 w-72 shadow-xl">
                <Phone className="size-[1.4em] text-lg rounded-lg bg-[#eab863] m-1 p-1" />
                <div className="text-left border-l-2">
                  <p className="text-xs ml-2">Números de telefono</p>
                  <p className="text-sm ml-2">3332284834 - 3123254728</p>
                </div>
              </div>
              <div className="flex bg-gray-100 rounded-lg p-1 text-gray-600 items-center gap-0.5 w-72 shadow-xl">
                <Mail className="size-[1.4em] text-lg rounded-lg bg-[#eab863] m-1 p-1" />
                <div className="text-left border-l-2">
                  <p className="text-xs ml-2">Correo electronico</p>
                  <p className="text-sm ml-2">vienapanaderia@gmail.com</p>
                </div>
              </div>
              <div className="flex bg-gray-100 rounded-lg p-1 text-gray-600 items-center gap-0.5 w-72 shadow-xl">
                <MapPin className="size-[1.4em] text-lg rounded-lg bg-[#eab863] m-1 p-1" />
                <div className="text-left border-l-2">
                  <p className="text-xs ml-2">Dirección</p>
                  <p className="text-sm ml-2">
                    Carrera 15 149 55, Pereira - Risaralda
                  </p>
                </div>
              </div>
              <div className=" bg-gray-100 rounded-lg p-1 text-gray-600 gap-0.5 w-72 transition duration-300  hover:-translate-y-1 shadow-xl">
                <a className="flex items-center" href="https://maps.app.goo.gl/PaXpjGWEK9GsBDEe6">
                <Map className="size-[1.4em] text-lg rounded-lg bg-[#eab863] m-1 p-1" />
                <div className="text-left w-full border-l-2 h-9 ml-1 flex align-middle">
                  <p className="text-sm flex flex-row justify-between items-center w-full ml-2.5">
                    Buscanos en el mapa
                    <img
                      src="assets/right-arrow.webp"
                      alt=""
                      className="size-4 mr-3 mt-1"
                    />
                  </p>
                </div>
                </a>
              </div>
              <div className="flex bg-gray-100 rounded-lg p-1 text-gray-600 items-center gap-0.5 w-72 shadow-xl">
                <Clock className="size-[1.4em] text-lg rounded-lg bg-[#eab863] m-1 p-1" />
                <div className="text-left border-l-2">
                  <p className="text-xs ml-2">Encuentranos</p>
                  <p className="text-sm ml-2">Lun - Dom: 6AM / 9PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
      <div className="max-w-5xl bg-gray-300 mx-auto px-6 pt-6 border-t-4 pb-5 border-[#e3b667] flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-gray-600">
        <p>© 2026 Pandería Viena · Todos los derechos reservados.</p>
        <p>Hecho con ❤️ en el Chocó</p>
      </div>
    </div>
  );
}
