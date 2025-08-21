"use client";

import { Navigation } from "@/components/navigation";
import { api } from "@/lib/trpc";
import { parseMarkdown } from "@/lib/markdown";
import { useState } from "react";
import { Calendar, Pin, User, X } from "lucide-react";
import { useSession } from "next-auth/react";
import Link from "next/link";

export default function BlogPage() {
  const [selectedPost, setSelectedPost] = useState<string | null>(null);
  const { data: session } = useSession();

  const { data: postsData, isLoading } = api.post.getAll.useQuery({
    published: true,
    limit: 20,
  });

  const { data: selectedPostData } = api.post.getBySlug.useQuery(
    { slug: selectedPost! },
    { enabled: !!selectedPost }
  );

  const posts = postsData?.posts ?? [];

  return (
    <>
      <Navigation />
      
      <main id="main-content" className="min-h-screen bg-white dark:bg-neutral-950">
        <div className="container mx-auto px-4 py-16">
          {/* Header */}
          <div className="text-center space-y-6 mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-neutral-100">
              Blog & Insights
            </h1>
            <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              Exploring analytics best practices, data science methodologies, and the latest in AI applications.
            </p>
            
            {session && (
              <div className="flex justify-center">
                <Link 
                  href="/blog/admin"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                >
                  Admin Panel
                </Link>
              </div>
            )}
          </div>

          {/* Blog Posts Grid */}
          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-neutral-200 dark:bg-neutral-800 h-48 rounded-lg mb-4"></div>
                  <div className="space-y-2">
                    <div className="bg-neutral-200 dark:bg-neutral-800 h-4 rounded w-3/4"></div>
                    <div className="bg-neutral-200 dark:bg-neutral-800 h-3 rounded w-1/2"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-16">
              <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
                No posts yet
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400">
                Check back soon for new content!
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <article
                  key={post.id}
                  className="group cursor-pointer"
                  onClick={() => setSelectedPost(post.slug)}
                >
                  <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-lg p-6 hover:border-neutral-300 dark:hover:border-neutral-600 transition-colors relative">
                    {post.pinned && (
                      <div className="absolute top-4 right-4">
                        <Pin className="h-4 w-4 text-blue-600 dark:text-blue-400 fill-current" />
                      </div>
                    )}
                    
                    <div className="space-y-4">
                      <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                        {post.title}
                      </h2>
                      
                      {post.excerpt && (
                        <p className="text-neutral-600 dark:text-neutral-400 line-clamp-3">
                          {post.excerpt}
                        </p>
                      )}
                      
                      <div className="flex items-center justify-between text-sm text-neutral-500 dark:text-neutral-500">
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4" />
                          <span>{post.author.name}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Blog Post Modal */}
      {selectedPost && selectedPostData && (
        <div 
          className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedPost(null);
            }
          }}
        >
          <div className="bg-white dark:bg-neutral-900 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-neutral-200 dark:border-neutral-700">
              <div className="flex items-center gap-2">
                {selectedPostData.pinned && (
                  <Pin className="h-4 w-4 text-blue-600 dark:text-blue-400 fill-current" />
                )}
                <h1 id="modal-title" className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                  {selectedPostData.title}
                </h1>
              </div>
              <button
                onClick={() => setSelectedPost(null)}
                className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
                aria-label="Close modal"
              >
                <X className="h-5 w-5 text-neutral-600 dark:text-neutral-400" />
              </button>
            </div>
            
            <div className="p-6 border-b border-neutral-200 dark:border-neutral-700">
              <div className="flex items-center gap-4 text-sm text-neutral-600 dark:text-neutral-400">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  <span>{selectedPostData.author.name}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>{new Date(selectedPostData.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
            
            <div className="p-6 overflow-y-auto max-h-[60vh]">
              <div className="markdown max-w-none">
                <div dangerouslySetInnerHTML={{ __html: parseMarkdown(selectedPostData.content) }} />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}