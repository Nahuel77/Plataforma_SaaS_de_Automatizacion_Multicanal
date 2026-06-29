"use client";

import { useState } from "react";
import { getQrCode } from "@/lib/api/channels.client";

type Props = {
  channelId: string;
};

export default function ChannelQr({ channelId }: Props) {
  const [showQr, setShowQr] = useState(false);
  const [qrCode, setQrCode] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleGenerateQr() {
    setShowQr(true);

    if (qrCode) return;

    setLoading(true);

    try {
      const data = await getQrCode(channelId);

      console.log("QR data: ", data);

      setQrCode(data.base64 ?? data.qrcode ?? data.qr);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        onClick={handleGenerateQr}
        className="
          block
          max-w-md
          w-full
          rounded-md
          px-6
          py-3
          my-3
          font-medium
          text-white
          transition
          hover:opacity-90
          cursor-pointer
        "
        style={{ background: "var(--gradient-text)" }}
      >
        Generar QR Code
      </button>

      {showQr && (
        <div className="flex flex-col items-center">
          <span className="text-3xl my-5">Escanea el QR</span>

          {loading ? (
            <span>Cargando...</span>
          ) : qrCode ? (
            <img src={qrCode} alt="QR Code" />
          ) : (
            <span>No se pudo obtener el QR.</span>
          )}
        </div>
      )}
    </>
  );
}
