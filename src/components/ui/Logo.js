import Image from "next/image";
import icon from "@/app/icon.svg";

// The app icon and name. The text size comes from the parent.
export default function Logo() {
  return (
    <span className="inline-flex items-center gap-2">
      <Image src={icon} alt="" loading="eager" className="size-[1.4em]" />
      Hishab
    </span>
  );
}
