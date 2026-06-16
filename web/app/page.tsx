import { Navbar } from "@/components/navbar";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div
            className="
              grid
              grid-cols-1
              xl:grid-cols-[1.15fr_0.85fr]
              items-center
              gap-12
              xl:gap-20
            "
          >
            {/* LEFT SIDE */}
            <div className="max-w-[620px]">
              <div
                className="
                  inline-flex
                  items-center
                  gap-2
                  border
                  border-violet-500/40
                  rounded-xl
                  px-4
                  py-2
                  mb-8
                "
                style={{
                  background: "#060d1e",
                  color: "#bec1ee",
                }}
              >
                <span className="material-symbols-outlined text-violet-500 text-lg">
                  stat_0
                </span>

                <span className="text-sm font-medium">
                  Tu plataforma, tus canales, tus clientes
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl xl:text-5xl font-bold leading-tight">
                Automatiza tus respuestas.
              </h1>

              <h1 className="text-4xl md:text-5xl xl:text-5xl font-bold leading-tight mb-8">
                Conecta con tus{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage: "var(--gradient-text)",
                  }}
                >
                  clientes.
                </span>
              </h1>

              <p className="text-lg text-muted-foreground leading-relaxed max-w-xl mb-10">
                Atiende a tus clientes incluso cuando no estás disponible.
                Respuestas en WhatsApp e Instagram, gestiona turnos, envía
                recordatorios y brinda información al instante desde una única
                plataforma de forma automatica las 24hs. <br />
                Menos tiempo respondiendo mensajes. Más tiempo para tu negocio.
              </p>

              <div className="flex my-10">
                <div
                  className="flex flex-col justify-evenly items-center border w-40 h-40 mr-6 rounded-xl border-violet-500/40"
                  style={{
                    background: "#060d1e",
                    color: "#bec1ee",
                  }}
                >
                  <span
                    className="material-symbols-outlined p-3 rounded-xl text-xl"
                    style={{
                      background: "#161033",
                      color: "#d16dfc",
                    }}
                  >
                    admin_panel_settings
                  </span>
                  <h3 className="text-white text-md">Instancia dedicada</h3>
                  <span className="text-sm mx-2">
                    Aisla y administra tu propio entorno.
                  </span>
                </div>
                <div
                  className="flex flex-col justify-evenly items-center border w-40 h-40 mr-6 rounded-xl border-violet-500/40"
                  style={{
                    background: "#060d1e",
                    color: "#bec1ee",
                  }}
                >
                  <span
                    className="material-symbols-outlined p-3 rounded-xl text-xl"
                    style={{
                      background: "#0c1e52",
                      color: "#5490fe",
                    }}
                  >
                    sms
                  </span>
                  <h3 className="text-white text-md">Canales Ilimitados</h3>
                  <span className="text-sm mx-2">
                    Abre todos los canales que necesites.
                  </span>
                </div>
                <div
                  className="flex flex-col justify-evenly items-center border w-40 h-40 mr-6 rounded-xl border-violet-500/40"
                  style={{
                    background: "#060d1e",
                    color: "#bec1ee",
                  }}
                >
                  <span
                    className="material-symbols-outlined p-3 rounded-xl text-xl"
                    style={{
                      background: "#052220",
                      color: "#09ee91",
                    }}
                  >
                    bolt
                  </span>
                  <h3 className="text-white text-md">Facil y rapido</h3>
                  <span className="text-sm mx-2">
                    En minutos, listo para usar.
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="#"
                  className="
                    inline-flex
                    items-center
                    justify-center
                    rounded-xl
                    px-6
                    py-3
                    font-medium
                    text-white
                    transition
                    hover:opacity-90
                  "
                  style={{
                    background: "var(--gradient-text)",
                  }}
                >
                  Comenzar gratis
                </Link>

                <Link
                  href="#"
                  className="
                    inline-flex
                    items-center
                    justify-center
                    rounded-xl
                    border
                    border-border
                    px-6
                    py-3
                    font-medium
                    transition
                    hover:bg-white/5
                    hover:border-violet-500/40
                  "
                >
                  Ver documentación
                </Link>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="flex justify-center xl:justify-end">
              <div
                className="
                  relative
                  w-[280px]
                  h-[460px]
                  md:w-[320px]
                  md:h-[520px]
                  xl:w-[360px]
                  xl:h-[580px]
                  rounded-3xl
                  border
                  border-primary/50
                  bg-card/10
                  backdrop-blur-xl
                  overflow-hidden
                  animate-float
                "
              >
                {/* Glow */}
                <div className="absolute -left-24 top-44 h-48 w-48 rounded-full bg-primary/30 blur-3xl" />

                {/* Top Bar */}
                <div className="flex items-center gap-2 px-4 h-14 border-b border-primary/20">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-blue-400" />
                </div>

                <div className="flex h-[calc(100%-56px)]">
                  {/* Sidebar */}
                  <aside className="w-20 border-r border-primary/20 flex flex-col items-center py-6 gap-8">
                    <div className="w-12 h-12 rounded-2xl bg-green-500 flex items-center justify-center text-white font-bold">
                      W
                    </div>

                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-yellow-400 via-pink-500 to-purple-600 flex items-center justify-center text-white font-bold">
                      I
                    </div>
                  </aside>

                  {/* Chat Area */}
                  <div className="flex-1 p-4 space-y-4">
                    <div className="flex justify-end">
                      <div className="w-40 h-14 rounded-2xl bg-primary/90" />
                    </div>

                    <div className="w-full h-12 rounded-xl bg-white/5" />

                    <div className="w-full h-12 rounded-xl bg-white/5" />

                    <div className="flex justify-end">
                      <div className="w-48 h-16 rounded-2xl bg-primary/90" />
                    </div>

                    <div className="w-full h-12 rounded-xl bg-white/5" />

                    <div className="w-3/4 h-8 rounded-xl bg-white/5" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
