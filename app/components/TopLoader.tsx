"use client";

import { useLoader } from "../context/LoaderContext";

export default function TopLoader() {
  const { loading } = useLoader();

  return (
    <>
      {loading && (
        <div className="fixed top-0 left-0 w-full z-50">
          <div className="h-1 bg-blue-600 animate-pulse w-full"></div>
        </div>
      )}
    </>
  );
}