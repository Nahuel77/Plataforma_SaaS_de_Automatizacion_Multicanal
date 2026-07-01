import { Sidebar } from "@/components/sidebar";
import { getChannelById } from "@/lib/api/channels.server";
import ChannelQr from "./channel-qr";
import ChannelActions from "@/lib/api/channels-actions";

type Props = {
  params: Promise<{
    id: string;
    channelId: string;
  }>;
};

export default async function ChannelPage({ params }: Props) {
  const { id: businessId, channelId } = await params;
  const channel = await getChannelById(channelId);

  return (
    <div className="p-8">
      <Sidebar />

      <div className="ml-64">
        <h2 className="text-4xl font-bold">Canal</h2>

        <div className="my-6">
          <p>Tipo: {channel.type}</p>
          <p>Descripcion: {channel.name}</p>
          <p>Estado: {channel.status}</p>
          <p>Creado: {channel.createdAt}</p>
        </div>
        <div>
          <ChannelActions businessId={businessId} channelId={channel.id} />
          <ChannelQr channelId={channel.id} />
        </div>
      </div>
    </div>
  );
}
