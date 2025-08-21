import { extractExcerpt, generateSlug } from '@/lib/markdown';

describe('Markdown utilities', () => {
  describe('extractExcerpt', () => {
    it('extracts plain text from markdown', () => {
      const markdown = '# Title\n\nThis is **bold** and *italic* text.';
      const excerpt = extractExcerpt(markdown);
      
      expect(excerpt).not.toContain('#');
      expect(excerpt).not.toContain('**');
      expect(excerpt).not.toContain('*');
      expect(excerpt).toContain('Title');
      expect(excerpt).toContain('bold');
      expect(excerpt).toContain('italic');
    });

    it('truncates long text', () => {
      const longText = 'a'.repeat(200);
      const excerpt = extractExcerpt(longText, 100);
      
      expect(excerpt.length).toBeLessThanOrEqual(104); // 100 + '...'
      expect(excerpt).toEndWith('...');
    });

    it('preserves short text', () => {
      const shortText = 'Short text';
      const excerpt = extractExcerpt(shortText);
      
      expect(excerpt).toBe(shortText);
      expect(excerpt).not.toEndWith('...');
    });
  });

  describe('generateSlug', () => {
    it('converts title to URL-friendly slug', () => {
      const title = 'Hello World! This is a Test';
      const slug = generateSlug(title);
      
      expect(slug).toBe('hello-world-this-is-a-test');
    });

    it('removes special characters', () => {
      const title = 'Title with @#$% special chars!';
      const slug = generateSlug(title);
      
      expect(slug).toBe('title-with-special-chars');
    });

    it('handles multiple spaces', () => {
      const title = 'Title   with    multiple    spaces';
      const slug = generateSlug(title);
      
      expect(slug).toBe('title-with-multiple-spaces');
    });
  });
});