import Image from "next/image";
import Link from "next/link";

type Props = {
  title: string;
  src: string;
  /** If given, the image links to that post. */
  slug?: string;
};

export function CoverImage({ title, src, slug }: Props) {
  const image = (
    <Image
      src={src}
      alt={`Cover image for ${title}`}
      className={`w-full shadow-sm ${slug ? "transition-shadow duration-200 hover:shadow-lg" : ""}`}
      width={1300}
      height={630}
    />
  );

  return slug ? (
    <Link href={`/posts/${slug}`} aria-label={title}>
      {image}
    </Link>
  ) : (
    image
  );
}
