
export default function ComingSoon() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-appBase-500 to-appBase-800 font-poppins">
      <div className="text-center p-16 bg-white/10 backdrop-blur-sm rounded-lg shadow-2xl border border-white/20">
        <h1 className="text-6xl md:text-8xl font-bold text-white animate-pulse">
          Coming Soon
        </h1>
        <p className="mt-4 text-xl md:text-2xl text-white/80">
          Estamos trabajando en algo increíble. ¡Espéralo!
        </p>

        {/* Temporizador (opcional) */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 bg-white/10 rounded-lg">
            <span className="text-4xl font-bold text-white">30</span>
            <p className="text-sm text-white/70">Días</p>
          </div>
          <div className="p-4 bg-white/10 rounded-lg">
            <span className="text-4xl font-bold text-white">12</span>
            <p className="text-sm text-white/70">Horas</p>
          </div>
          <div className="p-4 bg-white/10 rounded-lg">
            <span className="text-4xl font-bold text-white">45</span>
            <p className="text-sm text-white/70">Minutos</p>
          </div>
          <div className="p-4 bg-white/10 rounded-lg">
            <span className="text-4xl font-bold text-white">18</span>
            <p className="text-sm text-white/70">Segundos</p>
          </div>
        </div>

        <div>
          <a
            href="/"
            className="px-6 py-2 bg-white text-indigo-600 font-semibold rounded-lg hover:bg-indigo-50 transition duration-300 mt-8 inline-block"
          >
            Volver al inicio
          </a>
        </div>

        {/*}
        <div className="mt-8 max-w-md mx-auto">
          <p className="text-lg text-white/80 mb-4">
            ¡Suscríbete para recibir actualizaciones!
          </p>
          <form className="flex gap-2">
            <input
              type="email"
              placeholder="Tu correo electrónico"
              className="flex-1 px-4 py-2 rounded-lg bg-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <button
              type="submit"
              className="px-6 py-2 bg-white text-indigo-600 font-semibold rounded-lg hover:bg-indigo-50 transition duration-300"
            >
              Suscribirse
            </button>
          </form>
        </div>


        <div className="mt-8 flex justify-center gap-4">
          <a
            href="#"
            className="text-white hover:text-indigo-200 transition duration-300"
          >
            <FaTwitter className="w-8 h-8" />
          </a>
          <a
            href="#"
            className="text-white hover:text-indigo-200 transition duration-300"
          >
            <FaInstagram className="w-8 h-8" />
          </a>
        </div>
        */}
      </div>
      
    </div>
  );
}