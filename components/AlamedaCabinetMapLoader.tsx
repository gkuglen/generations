"use client";

import dynamic from "next/dynamic";

const AlamedaCabinetMap = dynamic(() => import("@/components/AlamedaCabinetMap"), {
  ssr: false,
  loading: () => <p>Loading map…</p>,
});

export default AlamedaCabinetMap;
