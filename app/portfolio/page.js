"use client";
import { useEffect } from "react";

export default function PortfolioPage() {
  useEffect(() => {
    window.location.href =
      "https://astonishing-pavlova-b1de66.netlify.app/";
  }, []);

  return <p>Redirecting...</p>;
}
