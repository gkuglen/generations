"use client";

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";
import "./alameda-cabinet-map.css";
import type { FeatureCollection, Point } from "geojson";

const CABINETS_DATA_URL = "/data/alameda-cabinets.geojson";

// The 5 highest-foot-traffic intersections selected for the pilot,
// numbered in presentation order.
const PILOT_LOCATIONS: { objectId: number; number: number; label: string }[] = [
  { objectId: 90, number: 1, label: "Park St & Central Ave" },
  { objectId: 88, number: 2, label: "Park St & Otis Dr" },
  { objectId: 73, number: 3, label: "Webster St & Santa Clara Ave" },
  { objectId: 52, number: 4, label: "Webster St & Atlantic Ave" },
  { objectId: 66, number: 5, label: "Main St & Ralph Appezzato Memorial Pkwy" },
];

type CabinetProperties = {
  OBJECTID: number;
  RD_INT: string | null;
  INTERSECTION: string | null;
  CABINET_CONDITION: string | null;
  OWNER: string | null;
  MAINTAINED_BY: string | null;
  GEN_LOCATION: string | null;
  F600FT_School: string | null;
  F600FT_Park: string | null;
};

function popupHtml(props: CabinetProperties) {
  return `
    <strong>${props.RD_INT ?? "Unknown location"}</strong><br/>
    Intersection: ${props.INTERSECTION ?? "—"}<br/>
    Condition: ${props.CABINET_CONDITION ?? "—"}<br/>
    Owner: ${props.OWNER ?? "—"}<br/>
    Maintained by: ${props.MAINTAINED_BY ?? "—"}<br/>
    Area: ${props.GEN_LOCATION ?? "—"}<br/>
    School within 600 feet: ${props.F600FT_School ?? "—"}<br/>
    Park within 600 feet: ${props.F600FT_Park ?? "—"}
  `;
}

export default function AlamedaCabinetMap() {
  const mapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    let map: L.Map | undefined;
    let cancelled = false;

    async function initializeMap() {
      const L = (await import("leaflet")).default;

      const response = await fetch(CABINETS_DATA_URL);
      const data: FeatureCollection<Point, CabinetProperties> = await response.json();

      if (cancelled || !mapRef.current) return;

      // Vector layers (circle markers) require the map to already have a
      // view before they're added, or Leaflet's renderer throws when the
      // first fitBounds/setView call tries to reset them.
      map = L.map(mapRef.current).setView([37.765, -122.255], 13);

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19,
      }).addTo(map);

      const cabinetLayer = L.geoJSON(data, {
        pointToLayer: (feature, latlng) =>
          L.circleMarker(latlng, {
            radius: 6,
            color: "#ffffff",
            weight: 1,
            fillColor: "#6d28d9",
            fillOpacity: 1,
          }),
        onEachFeature: (feature, layer) => {
          layer.bindPopup(popupHtml(feature.properties));
        },
      }).addTo(map);

      const pilotByObjectId = new Map(
        PILOT_LOCATIONS.map((pilot) => [pilot.objectId, pilot])
      );

      for (const feature of data.features) {
        const pilot = pilotByObjectId.get(feature.properties.OBJECTID);
        if (!pilot) continue;

        const [lon, lat] = feature.geometry.coordinates;

        // Outlined ring around the base marker to highlight the selection.
        const ring = L.circleMarker([lat, lon], {
          radius: 11,
          color: "#000000",
          weight: 3,
          fillOpacity: 0,
        }).addTo(map);

        ring.bindPopup(popupHtml(feature.properties));
        ring.bindTooltip(String(pilot.number), {
          permanent: true,
          direction: "top",
          offset: [0, -8],
          className: "pilot-number-label",
        });
      }

      // The container's final responsive size isn't settled yet when the
      // map initializes, so fitBounds can compute against a stale size.
      map.invalidateSize();

      const bounds = cabinetLayer.getBounds();
      if (bounds.isValid()) {
        map.fitBounds(bounds.pad(0.15));
        map.setZoom(map.getZoom() + 1);
      }
    }

    const resizeObserver = new ResizeObserver(() => {
      map?.invalidateSize();
    });
    resizeObserver.observe(mapRef.current);

    initializeMap().catch((error) => {
      console.error("Unable to load Alameda cabinet map:", error);
    });

    return () => {
      cancelled = true;
      resizeObserver.disconnect();
      map?.remove();
    };
  }, []);

  return (
    <div
      ref={mapRef}
      aria-label="Map of City of Alameda traffic signal cabinets"
      style={{
        width: "100%",
        height: "650px",
        borderRadius: "12px",
        overflow: "hidden",
      }}
    />
  );
}
