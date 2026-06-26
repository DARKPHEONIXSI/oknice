import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { POSTS } from '../mock';

const PostDetail = () => {
  const { id } = useParams();
  const post = POSTS.find((p) => p.id === Number(id));
  if (!post) {
    return (
      <div className="relative z-10 pt-40 pb-20 px-4 text-center">
        <div className="font-serif-display text-3xl text-frost">Post not found</div>
        <Link to="/" className="mt-6 inline-block text-frost-muted link-underline">Return to the journal</Link>
      </div>
    );
  }
  const related = POSTS.filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <div className="relative z-10 pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-frost-muted hover:text-frost mb-8"><ArrowLeft className="w-4 h-4" /> Back to the journal</Link>

        <div className="flex items-center gap-3 mb-6 text-xs">
          {post.tags.map((t) => <span key={t} className="px-2.5 py-1 rounded-full border border-white/15 text-frost-soft">{t}</span>)}
        </div>

        <h1 className="font-serif-display text-4xl md:text-6xl ice-shine leading-[1.05]">{post.title}</h1>

        <div className="mt-6 flex items-center gap-6 text-xs text-frost-soft">
          <span>{post.author}</span>
          <span className="inline-flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" /> {post.date}</span>
          <span className="inline-flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {post.readTime}</span>
        </div>

        <div className="mt-10 rounded-3xl overflow-hidden glass">
          <img src={post.cover} alt={post.title} className="w-full h-[420px] object-cover" />
        </div>

        <div className="mt-12 prose prose-invert max-w-none">
          {post.content.split('\n\n').map((para, i) => (
            <p key={i} className="text-frost-muted text-lg leading-[1.85] mb-6">{para}</p>
          ))}
        </div>

        <div className="frost-divider my-16" />

        <div>
          <div className="eyebrow mb-6">Continue reading</div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((r) => (
              <Link to={`/post/${r.id}`} key={r.id} className="glass rounded-2xl overflow-hidden lift">
                <img src={r.cover} alt={r.title} className="w-full h-40 object-cover" />
                <div className="p-5">
                  <div className="font-serif-display text-lg text-frost leading-snug">{r.title}</div>
                  <div className="mt-2 text-xs text-frost-soft">{r.author} · {r.readTime}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostDetail;
