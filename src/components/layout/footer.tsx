export function Footer() {
  return (
    <footer id="contacto" className="bg-bark-900 text-cream-100 pt-12 pb-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:text-start items-center md:items-start text-center gap-10">
        <img src="/assets/logo.png" alt="logo-footer" className="w-24 h-24 rounded-full" />
        {/* Columna 1 — Contacto */}
        <div className="flex flex-col gap-3">
          <h3 className="text-white font-semibold text-sm uppercase tracking-widest">
            Contacto
          </h3>
          <ul className="flex flex-col gap-2 text-cream-200 text-sm">
            <li>Numero de telefono: +57 300 000 0000</li>
            <li>Correo electronico: hola@pantolima.co</li>
          </ul>
        </div>

        {/* Columna 2 — Encuéntranos */}
        <div className="flex flex-col gap-3">
          <h3 className="text-white font-semibold text-sm uppercase tracking-widest">
            Encuéntranos
          </h3>
          <ul className="flex flex-col gap-2 text-cream-200 text-sm">
            <li>Cl. 28 #6-11, Istmina, Chocó</li>
            <li>Buscanos en el mapa 👉🏼<a href="https://maps.app.goo.gl/6H2Uy6LwZC2F7rbQ6" className="text-white hover:text">Aqui</a>👈🏻</li>
            <li className="mt-1 font-medium text-cream-100">Horarios</li>
            <li>Lun – Vie: 6:00 am – 8:00 pm</li>
            <li>Sáb – Dom: 7:00 am – 6:00 pm</li>
          </ul>
        </div>

      </div>

      {/* Divider + copyright */}
      <div className="max-w-5xl mx-auto px-6 mt-10 pt-6 border-t border-bark-700 flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-cream-200/60">
        <p>© 2026 Pan Tolima · Todos los derechos reservados.</p>
        <p>Hecho con ❤️ en el Chocó</p>
      </div>
    </footer>
  );
}