"use client";

import { Sidebar } from "@/components/sidebar";
import { useRouter, useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import type { ChannelType } from "@/lib/types/channel";
import {
  createChannel,
  getQrCode,
  getChannelStatus,
} from "@/lib/api/channels.client";

type ChannelForm = {
  name: string;
  channelType: ChannelType;
};

export default function NewChannel() {
  const router = useRouter();
  const params = useParams();
  const businessId = params.id as string;
  const [isCreatingChannel, setIsCreatingChannel] = useState(false);
  const [showQr, setShowQr] = useState(false);
  const [qrCode, setQrCode] = useState<string | null>(null);
  const pollingRef = useRef<NodeJS.Timeout | null>(null);
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<ChannelForm>();

  useEffect(() => {
    return () => {
      if (pollingRef.current) {
        clearInterval(pollingRef.current);
      }
    };
  }, []);

  async function waitForConnection(channelId: string) {
    pollingRef.current = setInterval(async () => {
      try {
        const status = await getChannelStatus(channelId);

        if (status.connected) {
          if (pollingRef.current) {
            clearInterval(pollingRef.current);
          }

          setShowQr(false);

          router.push(`/business/${businessId}`);
        }
      } catch (err) {
        console.error(err);
      }
    }, 2000);
  }

  async function onSubmit(data: ChannelForm) {
    try {
      setIsCreatingChannel(true);
      const response = await createChannel(
        businessId,
        data.name,
        data.channelType,
      );
      setShowQr(true);
      const qr = await getQrCode(response.channelId);
      setQrCode(qr.base64);
      waitForConnection(response.channelId);
    } catch (error) {
      console.error(error);
      setIsCreatingChannel(false);
    }
  }

  return (
    <div className="flex ml-64 p-8 h-max">
      <Sidebar />

      <div>
        <div className="flex items-center">
          <span
            className="material-symbols-outlined text-primary m-3 rounded-full p-1"
            style={{
              fontSize: "1.5rem",
              background: "#5313d46f",
            }}
          >
            add_2
          </span>

          <h2 className="text-xl my-8">Nuevo Canal</h2>
        </div>

        <div className="bg-secondary p-6 border border-secondary-border rounded w-200">
          <h3 className="text-4xl my-3">Crea tu canal</h3>

          <span className="text-third my-3">
            Configura tu canal en segundos.
          </span>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col my-8"
          >
            <span>Descripcion</span>
            <input
              placeholder="ej: 'ventas', 'atencion al cliente', 'reclamos'."
              className="my-3 border p-3 rounded-md bg-background border-secondary-border"
              {...register("name", { required: true })}
            />
            <span>Tipo del establecimiento</span>

            <select
              className="my-3 border p-3 rounded-md bg-background border-secondary-border"
              {...register("channelType", { required: true })}
            >
              <option value="">Seleccione una opción</option>
              <option value="WHATSAPP">WhatsApp</option>
              <option value="INSTAGRAM">Instagram</option>
            </select>

            <button
              disabled={isCreatingChannel}
              className="inline-flex items-center justify-center rounded-md w-full px-6 py-3 my-3 font-medium text-white transition cursor-pointer disabled:opacity-50 hover:opacity-90"
              style={{ background: "var(--gradient-text)" }}
              type="submit"
            >
              {isCreatingChannel ? "Conectando..." : "Crear"}
            </button>
          </form>

          {showQr && (
            <div className="flex flex-col justify-center items-center w-full">
              <span className="text-3xl m-5">Escanea el QR-Code</span>

              {qrCode ? (
                <img className="m-5" src={qrCode} />
              ) : (
                <span>Cargando QR...</span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
