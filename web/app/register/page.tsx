"use client";

import { Navbar } from "@/components/navbar";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useState } from "react";

type RegisterForm = {
  nombre: string;
  email: string;
  password: string;
  repeatPassword: string;
};

export default function RegisterPage() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    watch,
    formState: { isSubmitting },
  } = useForm<RegisterForm>();

  const [error, setError] = useState<string | null>(null);

  const password = watch("password");
  const repeatPassword = watch("repeatPassword");

  async function onSubmit(data: RegisterForm) {
    setError(null);

    if (data.password !== data.repeatPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: data.nombre,
          email: data.email,
          password: data.password,
        }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.message || "Error en registro");
      }

      router.push("/dashboard");
      router.refresh();
    } catch (err: any) {
      setError(err.message);
    }
  }

  return (
    <>
      <Navbar />
      <div className="grid grid-cols-[4fr_5fr] justify-center items-center m-6 w-300 h-200 rounded-xl self-center">
        <div
          className="flex flex-col justify-center items-center p-8 border h-180 rounded-tl-2xl rounded-bl-2xl"
          style={{ background: "var(--card)" }}
        >
          <span
            className="material-symbols-outlined bg-clip-text text-transparent p-6 m-6 border-3 rounded-full border-violet-500 animate-float"
            style={{
              backgroundImage: "var(--gradient-text)",
              fontSize: "6rem",
            }}
          >
            groups
          </span>
          <h3 className="text-4xl md:text-5xl xl:text-5xl font-bold leading-tight m-3">
            Crea tu cuenta
          </h3>
          <p className="m-3 text-muted-foreground">
            Unete a ChannelHub y comienza a conectar con tus clientes.
          </p>
          <div className="flex flex-col justify-start items-start">
            <div className="flex items-center justify-center">
              <span
                className="material-symbols-outlined p-1 m-2 rounded-xl"
                style={{
                  color: "#d487f5",
                  background: "#35196c",
                }}
              >
                check
              </span>
              <span>Precios super accesibles.</span>
            </div>
            <div className="flex items-center justify-center">
              <span
                className="material-symbols-outlined p-1 m-2 rounded-xl"
                style={{
                  color: "#d487f5",
                  background: "#35196c",
                }}
              >
                check
              </span>
              <span>Facilidad de pagos</span>
            </div>
            <div className="flex items-center justify-center">
              <span
                className="material-symbols-outlined p-1 m-2 rounded-xl"
                style={{
                  color: "#aac3f1",
                  background: "#1b2f7d",
                }}
              >
                check
              </span>
              <span>Cancela cuando quieras</span>
            </div>
            <hr className="border-t border-white/10 my-4" />
            <div>
              <span>¿Ya tienes cuenta?</span>
              <Link className="mx-3 text-primary" href="#">
                Iniciar sesion
              </Link>
            </div>
          </div>
        </div>

        <div className="flex justify-center items-center border p-5 h-180 rounded-tr-2xl rounded-br-2xl">
          <form
            className="flex flex-col w-full p-6"
            onSubmit={handleSubmit(onSubmit)}
          >
            <span className="mt-4">Nombre completo</span>
            <input
              className="my-3 border p-3 rounded-md"
              style={{ background: "var(--card)" }}
              {...register("nombre", { required: true })}
              placeholder="Nombre"
            />

            <span className="mt-4">Email</span>
            <input
              className="my-3 border p-3 rounded-md"
              style={{ background: "var(--card)" }}
              {...register("email", { required: true })}
              placeholder="Email"
            />

            <span className="mt-4">Contraseña</span>
            <input
              className="my-3 border p-3 rounded-md"
              style={{ background: "var(--card)" }}
              {...register("password", { required: true })}
              type="password"
              placeholder="Password"
            />

            <span className="mt-4">Repetir contraseña</span>
            <input
              className="my-3 border p-3 rounded-md"
              style={{ background: "var(--card)" }}
              {...register("repeatPassword", { required: true })}
              type="password"
              placeholder="Repite password"
            />

            {error && <p className="text-red-500 my-2">{error}</p>}

            <button
              className="inline-flex items-center justify-center rounded-md px-6 py-3 font-medium text-white
                transition hover:opacity-90 cursor-pointer w-full mt-4"
              style={{
                background: "var(--gradient-text)",
              }}
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Creando..." : "Crear cuenta"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
