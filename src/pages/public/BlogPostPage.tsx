import React from 'react';
import { useParams, Link } from 'react-router-dom';

export const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <div className="mb-8">
        <Link to="/blog" className="text-teal-600 hover:text-teal-700 text-sm font-semibold flex items-center gap-1">
          <span>&larr;</span> Kembali ke Blog
        </Link>
      </div>

      <article className="prose prose-slate lg:prose-lg mx-auto">
        <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Posted on 25 May 2026</span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-2 mb-6 capitalize leading-tight">
          {slug?.replace(/-/g, ' ') || 'Detail Artikel Blog'}
        </h1>
        <p className="text-slate-600 leading-relaxed mb-6 font-medium">
          Diterbitkan langsung oleh tim dokter hewan DigiVet untuk mengedukasi pemilik hewan tentang kiat menjaga kesejahteraan anabul mereka di rumah.
        </p>
        <p className="text-slate-600 leading-relaxed mb-4">
          WordPress REST API `/wp/v2/posts?slug={slug}` digunakan secara dinamis untuk meload full HTML content dari server admin panel WP secara langsung ke dalam component ini.
        </p>
        <p className="text-slate-600 leading-relaxed">
          Dengan arsitektur headless CMS seperti ini, Anda mendapat performa super cepat dari React SPA, sekaligus fleksibilitas penuh dari editor Gutenberg WordPress yang user-friendly bagi tim pembuat konten.
        </p>
      </article>
    </div>
  );
};
