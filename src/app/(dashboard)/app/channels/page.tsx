"use client";
import Link from "next/link";
import { PageHead } from "@/components/ui/PageHead";
import { EmptyState } from "@/components/ui/EmptyState";
import { Icon } from "@/components/Icon";

export default function ChannelsPage() {
  // Replace with fetched channels in production.
  const channels: never[] = [];

  return (
    <>
      <PageHead
        index="A.04 / Channels"
        title="Channels."
        subtitle="Здесь можно управлять всеми подключёнными каналами — мессенджеры, виджет, CRM."
        actions={
          <Link href="/app/channels/add" className="btn btn-primary">
            <Icon.Plus size={14} /> Добавить канал
          </Link>
        }
      />

      {channels.length === 0 ? (
        <EmptyState
          glyph="Ø"
          title="У вас ещё нет каналов"
          description="Подключите первый канал — Telegram, WhatsApp, Instagram или сайт‑виджет — за 60 секунд."
          action={
            <Link href="/app/channels/add" className="btn btn-primary">
              <Icon.Plus size={14} /> Добавить канал
            </Link>
          }
        />
      ) : null}
    </>
  );
}
