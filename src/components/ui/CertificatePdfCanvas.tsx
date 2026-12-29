"use client";

import { Document, Page, pdfjs } from "react-pdf";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

interface CertificatePdfCanvasProps {
  src: string;
  width: number;
}

export default function CertificatePdfCanvas({ src, width }: CertificatePdfCanvasProps) {
  return (
    <Document
      file={src}
      loading={<div className="absolute inset-0 animate-pulse bg-white" />}
      error={<div className="absolute inset-0 bg-white" />}
      className="flex h-full w-full items-start justify-center overflow-hidden"
    >
      <Page
        pageNumber={1}
        width={width}
        renderTextLayer={false}
        renderAnnotationLayer={false}
        renderForms={false}
        className="block !m-0"
      />
    </Document>
  );
}
