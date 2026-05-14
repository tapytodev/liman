"use client";

import { useEffect, useState } from "react";
import { whatsappHref } from "@/data/site.data";

export default function WhatsAppFloat() {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShown(true), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp ile yazın"
      className={`fixed bottom-6 left-6 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white transition-all duration-700 hover:scale-105 ${
        shown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
      }`}
    >
      <svg
        viewBox="0 0 32 32"
        className="h-7 w-7"
        fill="currentColor"
        aria-hidden
      >
        <path d="M19.11 17.27c-.27-.13-1.59-.78-1.84-.87-.25-.09-.42-.13-.6.13-.18.27-.69.87-.84 1.05-.16.18-.31.2-.58.07-.27-.13-1.14-.42-2.17-1.34-.8-.71-1.34-1.6-1.5-1.86-.16-.27-.02-.41.12-.55.12-.12.27-.31.4-.47.13-.16.18-.27.27-.45.09-.18.04-.34-.02-.47-.07-.13-.6-1.45-.83-1.98-.22-.52-.44-.45-.6-.46-.16 0-.34-.02-.52-.02-.18 0-.47.07-.71.34-.25.27-.93.91-.93 2.22 0 1.31.95 2.57 1.08 2.75.13.18 1.87 2.86 4.54 4.01.63.27 1.13.43 1.52.55.64.2 1.22.18 1.68.11.51-.08 1.59-.65 1.81-1.28.22-.63.22-1.18.16-1.28-.07-.11-.25-.18-.52-.31zM16.03 5.33c-5.91 0-10.71 4.8-10.71 10.7 0 1.88.49 3.72 1.43 5.34l-1.52 5.56 5.7-1.49a10.7 10.7 0 0 0 5.1 1.3h.01c5.9 0 10.7-4.8 10.71-10.71a10.62 10.62 0 0 0-3.13-7.57 10.62 10.62 0 0 0-7.59-3.13zm0 19.62h-.01a8.91 8.91 0 0 1-4.54-1.24l-.32-.19-3.38.89.9-3.3-.21-.34a8.9 8.9 0 0 1-1.36-4.74c0-4.92 4-8.92 8.93-8.92a8.86 8.86 0 0 1 6.31 2.61 8.87 8.87 0 0 1 2.61 6.31c0 4.92-4 8.92-8.93 8.92z" />
      </svg>
    </a>
  );
}
