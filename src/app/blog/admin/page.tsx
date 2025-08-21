"use client";

import { Navigation } from "@/components/navigation";
import { AuthGuard } from "@/components/auth/auth-guard";
import { api } from "@/lib/trpc";
import { generateSlug, extractExcerpt } from "@/lib/markdown";
import { useState } from "react";
import { Calendar, Edit, Pin, Plus, Save, Trash2, X, Eye, EyeOff } from "lucide-react";

interface PostFormData {
  title: string;
  content: string;
  excerpt: string;
  slug: string;
  published: boolean;
  pinned: boolean;
}

const defaultFormData: PostFormData = {
  title: "",
  content: "",
  excerpt: "",
  slug: "",
  published: false,
  pinned: false,
};

export default function BlogAdminPage() {
  const [isCreating, setIsCreating] = useState(false);
  const [editingPost, setEditingPost] = useState<string | null>(null);
  const [formData, setFormData] = useState<PostFormData>(defaultFormData);

  const utils = api.useUtils();
  
  const { data: postsData, isLoading } = api.post.getAllAdmin.useQuery({
    limit: 50,
  });

  const createPostMutation = api.post.create.useMutation({
    onSuccess: () => {
      utils.post.getAllAdmin.invalidate();
      utils.post.getAll.invalidate();
      setIsCreating(false);
      setFormData(defaultFormData);
    },
  });

  const updatePostMutation = api.post.update.useMutation({
    onSuccess: () => {
      utils.post.getAllAdmin.invalidate();
      utils.post.getAll.invalidate();
      setEditingPost(null);
      setFormData(defaultFormData);
    },
  });

  const deletePostMutation = api.post.delete.useMutation({
    onSuccess: () => {
      utils.post.getAllAdmin.invalidate();
      utils.post.getAll.invalidate();
    },
  });

  const posts = postsData?.posts ?? [];

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingPost) {
      updatePostMutation.mutate({
        id: editingPost,
        ...formData,
      });
    } else {
      createPostMutation.mutate(formData);
    }
  };

  const handleTitleChange = (title: string) => {
    const slug = generateSlug(title);
    setFormData(prev => ({ ...prev, title, slug }));
  };

  const handleContentChange = (content: string) => {
    const excerpt = extractExcerpt(content);
    setFormData(prev => ({ ...prev, content, excerpt }));
  };

  const startEdit = (post: typeof posts[0]) => {
    setFormData({
      title: post.title,
      content: post.content,
      excerpt: post.excerpt || "",
      slug: post.slug,
      published: post.published,
      pinned: post.pinned,
    });
    setEditingPost(post.id);
    setIsCreating(true);
  };

  const cancelEdit = () => {
    setIsCreating(false);
    setEditingPost(null);
    setFormData(defaultFormData);
  };

  return (
    <AuthGuard>
      <Navigation />
      
      <main id="main-content" className="min-h-screen bg-white dark:bg-neutral-950">
        <div className="container mx-auto px-4 py-16">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-100">
                Blog Administration
              </h1>
              <p className="text-neutral-600 dark:text-neutral-400 mt-2">
                Manage your blog posts and content.
              </p>
            </div>
            {!isCreating && (
              <button
                onClick={() => setIsCreating(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2"
              >
                <Plus className="h-4 w-4" />
                New Post
              </button>
            )}
          </div>

          {/* Create/Edit Form */}
          {isCreating && (
            <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-lg p-6 mb-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
                  {editingPost ? "Edit Post" : "Create New Post"}
                </h2>
                <button
                  onClick={cancelEdit}
                  className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
                >
                  <X className="h-4 w-4 text-neutral-600 dark:text-neutral-400" />
                </button>
              </div>

              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                    Title
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    className="w-full px-3 py-2 border border-neutral-200 dark:border-neutral-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                    Slug
                  </label>
                  <input
                    type="text"
                    value={formData.slug}
                    onChange={(e) => setFormData(prev => ({ ...prev, slug: e.target.value }))}
                    className="w-full px-3 py-2 border border-neutral-200 dark:border-neutral-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                    Content (Markdown)
                  </label>
                  <textarea
                    value={formData.content}
                    onChange={(e) => handleContentChange(e.target.value)}
                    rows={12}
                    className="w-full px-3 py-2 border border-neutral-200 dark:border-neutral-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                    Excerpt
                  </label>
                  <textarea
                    value={formData.excerpt}
                    onChange={(e) => setFormData(prev => ({ ...prev, excerpt: e.target.value }))}
                    rows={3}
                    className="w-full px-3 py-2 border border-neutral-200 dark:border-neutral-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100"
                    placeholder="Auto-generated from content if left empty"
                  />
                </div>

                <div className="flex items-center gap-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.published}
                      onChange={(e) => setFormData(prev => ({ ...prev, published: e.target.checked }))}
                      className="rounded border-neutral-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                      Published
                    </span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.pinned}
                      onChange={(e) => setFormData(prev => ({ ...prev, pinned: e.target.checked }))}
                      className="rounded border-neutral-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                      Pinned
                    </span>
                  </label>
                </div>

                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={cancelEdit}
                    className="px-4 py-2 border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 rounded-lg hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={createPostMutation.isPending || updatePostMutation.isPending}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 disabled:opacity-50"
                  >
                    <Save className="h-4 w-4" />
                    {editingPost ? "Update" : "Create"} Post
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Posts List */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
              All Posts ({posts.length})
            </h3>

            {isLoading ? (
              <div className="space-y-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="animate-pulse bg-neutral-200 dark:bg-neutral-800 h-20 rounded-lg"></div>
                ))}
              </div>
            ) : posts.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-neutral-600 dark:text-neutral-400">
                  No posts yet. Create your first post to get started!
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {posts.map((post) => (
                  <div
                    key={post.id}
                    className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-lg p-4 hover:border-neutral-300 dark:hover:border-neutral-600 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          {post.pinned && (
                            <Pin className="h-4 w-4 text-blue-600 dark:text-blue-400 fill-current" />
                          )}
                          <h4 className="text-lg font-medium text-neutral-900 dark:text-neutral-100 truncate">
                            {post.title}
                          </h4>
                          <div className="flex items-center gap-2">
                            {post.published ? (
                              <Eye className="h-4 w-4 text-green-600 dark:text-green-400" />
                            ) : (
                              <EyeOff className="h-4 w-4 text-neutral-400" />
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-neutral-500 dark:text-neutral-500">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                          </div>
                          <span>Slug: {post.slug}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => startEdit(post)}
                          className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
                          title="Edit post"
                        >
                          <Edit className="h-4 w-4 text-neutral-600 dark:text-neutral-400" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm('Are you sure you want to delete this post?')) {
                              deletePostMutation.mutate({ id: post.id });
                            }
                          }}
                          className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
                          title="Delete post"
                        >
                          <Trash2 className="h-4 w-4 text-red-600 dark:text-red-400" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </AuthGuard>
  );
}