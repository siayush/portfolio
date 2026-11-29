import { ScrambleText } from "@/components/scramble-text"
import { PostItem } from "@/components/post-item"
import { getPublishedPosts } from "@/lib/blog"
import { Metadata } from "next"

const posts = getPublishedPosts()

export default function BlogPage() {
  return (
    <main>
      <h1 className="text-4xl font-bold mb-8 text-white">
        <span className="text-accent accent-glow mr-2">*</span>
        <ScrambleText text="blog" />
      </h1>

      <div className="space-y-6 sm:space-y-4">
        {posts.map((post) => (
          <PostItem key={post.slug} post={post} />
        ))}
      </div>
    </main>
  )
}

export const metadata: Metadata = {
  title: "Blog",
  description: "Writings on programming, computer science, and more.",
  openGraph: {
    images: [
      {
        url: "/og/home?title=blog",
      },
    ],
  },
}
