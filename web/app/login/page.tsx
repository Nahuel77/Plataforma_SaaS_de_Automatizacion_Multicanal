"use client";

import { Navbar } from "@/components/navbar";
import Link from "next/link";
import { useForm } from "react-hook-form";

type LoginForm = {
  email: string;
  password: string;
};

export default function LoginPage() {
  const { register, handleSubmit } = useForm<LoginForm>();

  function onSubmit(data: LoginForm) {
    console.log(data);
  }

  return (
    <>
      <Navbar />
      <div className="m-6 border p-6 rounded-xl bg-card w-200 self-center">
        <h3 className="text-4xl md:text-5xl xl:text-5xl font-bold leading-tight my-3">
          Iniciar sesion
        </h3>
        <span className="text-ring">Accede a tu cuenta para continuar</span>
        <form className="flex flex-col" onSubmit={handleSubmit(onSubmit)}>
          <span className="mt-4">Email</span>
          <input
            className="my-3 border p-3 rounded-md bg-background"
            {...register("email")}
            placeholder="Email"
          />
          <span className="mt-4">Contraseña</span>
          <input
            className="my-3 border p-3 rounded-md bg-background"
            {...register("password")}
            type="password"
            placeholder="Password"
          />
          <Link className="flex justify-end my-3 text-primary" href="/">
            ¿Olvidaste tu contraseña?
          </Link>
          <button
            className="inline-flex items-center justify-center rounded-md px-6 py-3 my-3 font-medium text-white
                transition hover:opacity-90 cursor-pointer w-full"
            style={{
              background: "var(--gradient-text)",
            }}
            type="submit"
          >
            Entrar
          </button>
        </form>
      </div>
    </>
  );
}
