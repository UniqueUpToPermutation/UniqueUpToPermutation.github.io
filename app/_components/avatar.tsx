import Image from "next/image";
import type { Author } from "@/lib/posts";

export function Avatar({ name, picture }: Author) {
  return (
    <div className="flex items-center">
      <Image
        src={picture}
        className="mr-4 h-12 w-12 rounded-full object-cover"
        alt={name}
        width={64}
        height={64}
      />
      <div className="text-xl font-bold">{name}</div>
    </div>
  );
}
