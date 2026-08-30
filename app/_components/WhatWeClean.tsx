"use client";

import { useState } from "react";

interface Room {
  id: string;
  label: string;
  items: string[];
}

const rooms: Room[] = [
  {
    id: "kitchen",
    label: "Kitchen",
    items: [
      "Countertops",
      "Sink",
      "Stove & hob",
      "Cabinet fronts",
      "Tile backsplash",
      "Surfaces & shelves",
      "Floors",
    ],
  },
  {
    id: "bedroom",
    label: "Bedroom",
    items: [
      "Dust removal",
      "Furniture surfaces",
      "Windows & sills",
      "Ceiling fans",
      "Doors & door frames",
      "Corners & skirting",
      "Floors",
      "Under accessible furniture",
    ],
  },
  {
    id: "bathroom",
    label: "Bathroom",
    items: [
      "Toilet (inside & outside)",
      "Sink & basin",
      "Shower & bath",
      "Tiles & grout",
      "Mirrors",
      "Fixtures & fittings",
      "Floors",
    ],
  },
  {
    id: "living",
    label: "Living Areas",
    items: [
      "Furniture surfaces",
      "Windows & sills",
      "Ceiling fans",
      "Dust removal",
      "Floors",
      "Corners & skirting",
      "Hard-to-reach accessible areas",
    ],
  },
];

export default function WhatWeClean() {
  const [activeRoom, setActiveRoom] = useState("kitchen");
  const active = rooms.find((r) => r.id === activeRoom)!;

  return (
    <section
      id="what-we-clean"
      className="section"
      style={{ backgroundColor: "var(--color-warm-white)" }}
      aria-labelledby="what-we-clean-heading"
    >
      <div className="container">
        {/* Section header */}
        <div className="mb-10">
          <p className="label-sm mb-3">The checklist</p>
          <h2 id="what-we-clean-heading" className="heading-xl max-w-lg">
            We follow a structured room-by-room checklist.
          </h2>
          <p className="body-md mt-4 max-w-xl">
            Every clean is guided by a detailed checklist so nothing gets missed.
          </p>
        </div>

        {/* Tab buttons */}
        <div
          className="flex flex-wrap gap-2 mb-8"
          role="tablist"
          aria-label="Room categories"
        >
          {rooms.map((room) => (
            <button
              key={room.id}
              role="tab"
              aria-selected={activeRoom === room.id}
              aria-controls={`room-panel-${room.id}`}
              id={`room-tab-${room.id}`}
              className="gallery-tab"
              onClick={() => setActiveRoom(room.id)}
              style={
                activeRoom === room.id
                  ? {
                      backgroundColor: "var(--color-forest)",
                      color: "white",
                      borderColor: "var(--color-forest)",
                    }
                  : {}
              }
            >
              {room.label}
            </button>
          ))}
        </div>

        {/* Checklist panel */}
        <div
          id={`room-panel-${active.id}`}
          role="tabpanel"
          aria-labelledby={`room-tab-${active.id}`}
          className="card p-6 md:p-8 max-w-xl"
        >
          <h3 className="heading-md mb-5">{active.label}</h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {active.items.map((item) => (
              <li key={item} className="checklist-item">
                <span className="checklist-dot" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <p
            className="mt-6 text-xs italic"
            style={{ color: "rgba(32,37,34,0.45)" }}
          >
            Checklist items may vary by service type and property condition.
          </p>
        </div>
      </div>
    </section>
  );
}
