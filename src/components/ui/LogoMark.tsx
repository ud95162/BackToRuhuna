import Image from "next/image";

/**
 * The Back to Ruhuna emblem, from the client's artwork (public/images/logo-full.jpg).
 * Sits on a white disc so its maroon stays visible on the dark footer and photos.
 */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`grid size-9 flex-none place-items-center rounded-full bg-white sm:size-11 ${className}`}>
      <Image src="/images/logo-emblem.png" alt="" width={96} height={96} priority className="size-[88%]" />
    </span>
  );
}
