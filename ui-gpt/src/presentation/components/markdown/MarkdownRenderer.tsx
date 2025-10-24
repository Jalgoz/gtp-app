import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

import './markdown-renderer.css';

export const MarkdownRenderer = ({ content }: { content: string }) => (
  <div className="prose prose-invert max-w-none table-auto pb-2">
    <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
  </div>
);
