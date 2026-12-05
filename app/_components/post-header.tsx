import type { Post } from "@/lib/posts";
import { Avatar } from "./avatar";
import { CoverImage } from "./cover-image";
import { DateFormatter } from "./date-formatter";

type Props = Pick<Post, "title" | "coverImage" | "date" | "author">;

export function PostHeader({ title, coverImage, date, author }: Props) {
  return (
    <>
      <h1 className="mb-12 text-center text-5xl font-bold leading-tight tracking-tighter md:text-left md:text-7xl md:leading-none lg:text-8xl">
        {title}
      </h1>
      <div className="hidden md:mb-12 md:block">
        <Avatar {...author} />
      </div>
      <div className="mb-8 md:mb-16">
        <CoverImage title={title} src={coverImage} />
      </div>
      <div className="article-width">
        <div className="mb-6 block md:hidden">
          <Avatar {...author} />
        </div>
        <div className="mb-6 text-lg">
          <DateFormatter dateString={date} />
        </div>
      </div>
    </>
  );
}
