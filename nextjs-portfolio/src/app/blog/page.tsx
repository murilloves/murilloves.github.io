// app/blog/page.tsx
// import { getAllBlogPosts } from "@/lib/mdx";
// import BlogCard from "@/components/molecules/BlogCard";
import Typography from "@/components/atoms/Typography";

export default function BlogPage() {
  // const posts = getAllBlogPosts();

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <Typography variant="h1" className="mb-4">
            Technical Blog
          </Typography>
          <Typography
            variant="body"
            className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
          >
            Insights, tutorials, and thoughts on modern web development, React
            patterns, and engineering best practices.
          </Typography>
        </div>

        {/* <div className="grid gap-8">
          {posts.map((post, index) => (
            <BlogCard key={post.slug} post={post} index={index} />
          ))}
        </div> */}
      </div>
    </main>
  );
}
