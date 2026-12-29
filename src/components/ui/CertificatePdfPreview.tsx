"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

// react-pdf / pdfjs-dist require browser globals (e.g. DOMMatrix) at module
// evaluation time, so they must only ever be loaded in the browser.
const CertificatePdfCanvas = dynamic(() => import("./CertificatePdfCanvas"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 animate-pulse bg-white" />,
});

interface CertificatePdfPreviewProps {
  src: string;
  className?: string;
}

export default function CertificatePdfPreview({ src, className = "" }: CertificatePdfPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(640);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "300px 0px", threshold: 0.01 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const updateWidth = () => {
      const nextWidth = Math.floor(element.clientWidth);
      if (nextWidth > 0) setWidth(nextWidth);
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className={`relative h-full w-full overflow-hidden bg-white ${className}`}>
      {visible ? (
        <CertificatePdfCanvas src={src} width={width} />
      ) : (
        <div className="absolute inset-0 bg-white" />
      )}
    </div>
  );
}
