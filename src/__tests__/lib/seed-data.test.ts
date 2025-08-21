import { samplePosts } from '@/lib/seed-data';

describe('Sample Posts Data', () => {
  it('contains the expected number of posts', () => {
    expect(samplePosts).toHaveLength(3);
  });

  it('has posts with required fields', () => {
    samplePosts.forEach(post => {
      expect(post).toHaveProperty('title');
      expect(post).toHaveProperty('slug');
      expect(post).toHaveProperty('content');
      expect(post).toHaveProperty('excerpt');
      expect(post).toHaveProperty('published');
      expect(post).toHaveProperty('pinned');
      
      expect(typeof post.title).toBe('string');
      expect(typeof post.slug).toBe('string');
      expect(typeof post.content).toBe('string');
      expect(typeof post.excerpt).toBe('string');
      expect(typeof post.published).toBe('boolean');
      expect(typeof post.pinned).toBe('boolean');
    });
  });

  it('has at least one pinned post', () => {
    const pinnedPosts = samplePosts.filter(post => post.pinned);
    expect(pinnedPosts.length).toBeGreaterThan(0);
  });

  it('has unique slugs', () => {
    const slugs = samplePosts.map(post => post.slug);
    const uniqueSlugs = new Set(slugs);
    expect(uniqueSlugs.size).toBe(slugs.length);
  });

  it('has valid markdown content', () => {
    samplePosts.forEach(post => {
      expect(post.content).toMatch(/^#/); // Should start with a header
      expect(post.content.length).toBeGreaterThan(100); // Should have substantial content
    });
  });
});