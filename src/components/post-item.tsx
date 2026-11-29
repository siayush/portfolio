import { type PostSummary } from "@/lib/blog"
import Link from "next/link"
import { formatDate } from "@/lib/utils"

// One row in the /blog post list: date and title, linking to the post.
export function PostItem({ post }: { post: PostSummary }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      prefetch={true}
      className="group flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 rounded-lg p-3 -mx-3 transition-colors duration-200 hover:bg-neutral-900/50"
    >
      <span className="text-sm text-gray-500 sm:w-28 shrink-0 tabular-nums">
        {formatDate(post.metadata.date)}
      </span>
      <span className="text-gray-200 group-hover:text-accent transition-colors duration-200">
        {post.metadata.title.toLowerCase()}
      </span>
    </Link>
  )
}
