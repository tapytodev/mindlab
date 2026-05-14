"use client";

import { whatsappData } from "@/data/whatsapp.data";

export default function WhatsAppFloat() {
  const href = `https://wa.me/${whatsappData.phone}?text=${encodeURIComponent(whatsappData.message)}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      aria-label={whatsappData.label}
      className="fixed bottom-6 left-6 z-50 inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white border border-black/10 hover:scale-105 transition-transform"
    >
      <svg viewBox="0 0 32 32" width="26" height="26" fill="currentColor" aria-hidden="true">
        <path d="M19.11 17.21c-.27-.14-1.62-.8-1.87-.89-.25-.09-.43-.14-.62.14-.18.27-.7.89-.86 1.07-.16.18-.32.2-.59.07-.27-.14-1.15-.42-2.19-1.35-.81-.72-1.36-1.61-1.52-1.88-.16-.27-.02-.42.12-.55.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.62-1.5-.85-2.05-.22-.54-.45-.47-.62-.48l-.53-.01c-.18 0-.48.07-.73.34-.25.27-.96.94-.96 2.3 0 1.36.99 2.67 1.12 2.85.14.18 1.94 2.97 4.71 4.16.66.29 1.17.46 1.57.59.66.21 1.26.18 1.74.11.53-.08 1.62-.66 1.85-1.3.23-.64.23-1.18.16-1.3-.07-.12-.25-.18-.52-.32zM16.03 5.33c-5.91 0-10.71 4.8-10.71 10.71 0 1.88.49 3.72 1.43 5.34l-1.52 5.55 5.69-1.49a10.7 10.7 0 0 0 5.1 1.3h.01c5.91 0 10.71-4.8 10.71-10.7 0-2.86-1.11-5.55-3.14-7.57a10.65 10.65 0 0 0-7.57-3.14zm0 19.62h-.01a8.91 8.91 0 0 1-4.54-1.24l-.32-.19-3.38.89.9-3.29-.21-.34a8.88 8.88 0 0 1-1.36-4.74c0-4.91 4-8.91 8.91-8.91 2.38 0 4.62.93 6.3 2.61a8.85 8.85 0 0 1 2.61 6.3c0 4.91-4 8.91-8.9 8.91z"/>
      </svg>
    </a>
  );
}
