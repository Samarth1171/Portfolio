"use client";

import { useState } from "react";
import { Button, Card, Chip, Tabs, TextField, ToolbarButton } from "@/components/ui";

export default function DesignSystemPage() {
  const [tab, setTab] = useState("details");
  const [chip, setChip] = useState("all");

  return (
    <main className="mx-auto max-w-6xl px-5 py-10 pb-[var(--toolbar-clearance)] md:px-8">
      <h1 className="font-[family-name:var(--font-display)] text-[36px] font-bold leading-[43px]">
        Design system
      </h1>
      <p className="mt-2 text-[15px] leading-[23px] text-[var(--color-muted-text)]">
        Neutral surfaces and type · color reserved for selection, comments and cursor
        labels.
      </p>

      <section className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-7">
        {[
          ["White", "#FFFFFF", "var(--color-surface)"],
          ["Canvas", "#F2F3F4", "var(--color-canvas)"],
          ["Border", "#DDDFE2", "var(--color-border)"],
          ["Ink", "#171719", "var(--color-ink)"],
          ["Selection", "#0073E4", "var(--canvas-selection)"],
          ["Comment", "#7F56D4", "var(--canvas-comment)"],
          ["Samarth cursor", "#8A3434", "var(--canvas-samarth)"],
        ].map(([name, hex, color]) => (
          <div key={name}>
            <div
              className="h-[65px] rounded-[9px] border border-[var(--color-border)]"
              style={{ background: color }}
            />
            <p className="mt-3 text-[14px] font-medium">{name}</p>
            <p className="text-[12px] text-[var(--color-muted-text)]">{hex}</p>
          </div>
        ))}
      </section>

      <section className="mt-10">
        <h2 className="text-[16px] font-semibold">Buttons</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button>Work with me</Button>
          <Button variant="secondary">View work</Button>
          <Button disabled>Work with me</Button>
          <Button variant="secondary" disabled>
            View work
          </Button>
          <Button loading>Saving…</Button>
        </div>
        <p className="mt-3 text-[12px] text-[var(--color-muted-text)]">
          Hover, press, and tab to each control to see focus-visible.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-[16px] font-semibold">File tabs</h2>
        <div className="mt-4 flex max-w-xl overflow-hidden border border-[var(--color-border)]">
          <div className="flex h-[68px] flex-1 items-center justify-center bg-[var(--color-paper)] text-[18px] font-medium text-[var(--color-muted-text)]">
            Home
          </div>
          <div className="flex h-[68px] flex-1 items-center justify-center bg-[var(--color-selection-soft)] text-[18px] font-medium text-[var(--color-muted-text)]">
            Hover
          </div>
          <div className="flex h-[68px] flex-1 items-center justify-center bg-[var(--color-surface)] text-[18px] font-medium text-[var(--color-brand)]">
            Selected
          </div>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-[16px] font-semibold">Tabs, chips, cards</h2>
        <div className="mt-4">
          <Tabs
            label="Example tabs"
            tabs={[
              { id: "details", label: "Details" },
              { id: "activity", label: "Activity" },
            ]}
            value={tab}
            onChange={setTab}
          />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Chip selected={chip === "all"} onClick={() => setChip("all")}>
            All
          </Chip>
          <Chip selected={chip === "product"} onClick={() => setChip("product")}>
            Digital product
          </Chip>
          <Chip disabled>Disabled</Chip>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <Card>
            <p className="text-[14px] font-medium">Default card</p>
            <p className="text-[12px] text-[var(--color-muted-text)]">Quiet surface</p>
          </Card>
          <Card interactive selected>
            <p className="text-[14px] font-medium">Selected card</p>
            <p className="text-[12px] text-[var(--color-muted-text)]">
              Hover and press me
            </p>
          </Card>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-[16px] font-semibold">Toolbar buttons</h2>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <ToolbarButton label="Select" active>
            Select
          </ToolbarButton>
          <ToolbarButton label="Pan the canvas">Pan</ToolbarButton>
          <ToolbarButton label="Disabled" disabled>
            Off
          </ToolbarButton>
        </div>
      </section>

      <section className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <TextField label="Email" placeholder="Enter email" />
        <TextField label="Email" placeholder="Enter email" defaultValue="" />
        <TextField label="Email" defaultValue="samarth@example.com" />
        <TextField
          label="Email"
          placeholder="Enter email"
          error="Enter a valid email address."
        />
        <TextField
          label="Email"
          placeholder="Enter email"
          disabled
          hint="Unavailable"
        />
        <TextField
          label="Email"
          placeholder="Enter email"
          hint="Loading field"
          readOnly
        />
      </section>
    </main>
  );
}
