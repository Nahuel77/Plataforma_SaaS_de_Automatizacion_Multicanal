"use client";

import { Navbar } from "@/components/navbar";
import { useAuth } from "@/contexts/auth-context";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

type LoginForm = {
  email: string;
  password: string;
};

export default function LoginPage() {
  const router = useRouter();

  const { login } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<LoginForm>();

  async function onSubmit(data: LoginForm) {
    try {
      console.log("ANTES LOGIN");
      await login(data.email, data.password);
      console.log("DESPUÉS LOGIN");
      router.push("/dashboard");
    } catch (error) {
      console.error(error);
      alert("Email o contraseña incorrectos");
    }
  }

  return (
    <>
      <Navbar />

      <div className="m-6 border p-6 rounded-xl bg-card w-200 self-center">
        <h3 className="text-4xl md:text-5xl xl:text-5xl font-bold leading-tight my-3">
          Iniciar sesión
        </h3>

        <span className="text-ring">Accede a tu cuenta para continuar</span>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col">
          <span className="mt-4">Email</span>

          <input
            className="my-3 border p-3 rounded-md bg-background"
            {...register("email", {
              required: true,
            })}
            placeholder="Email"
            type="email"
          />

          <span className="mt-4">Contraseña</span>

          <input
            className="my-3 border p-3 rounded-md bg-background"
            {...register("password", {
              required: true,
            })}
            type="password"
            placeholder="Password"
          />

          <Link
            className="flex justify-end my-3 text-primary"
            href="/forgot-password"
          >
            ¿Olvidaste tu contraseña?
          </Link>

          <button
            disabled={isSubmitting}
            className="inline-flex items-center justify-center rounded-md px-6 py-3 my-3 font-medium text-white transition hover:opacity-90 cursor-pointer w-full disabled:opacity-50"
            style={{
              background: "var(--gradient-text)",
            }}
            type="submit"
          >
            {isSubmitting ? "Entrando..." : "Entrar"}
          </button>
        </form>
      </div>
    </>
  );
}
