import React from 'react';
import { Link } from 'react-router-dom';

export const BlogListPage: React.FC = () => {
  const mockPosts = [
    { slug: 'perawatan-kucing-persia', title: 'Tips Perawatan Rutin Kucing Persia Agar Bulu Tidak Mudah Menggumpal', excerpt: 'Kucing persia membutuhkan perhatian ekstra pada bulunya yang tebal. Simak tips menyisir dan nutrisi optimal di sini.', date: '25 May 2026' },
    { slug: 'vaksinasi-wajib-anjing', title: 'Daftar Lengkap Vaksinasi Wajib untuk Anak Anjing (Puppy) di Tahun Pertama', excerpt: 'Jangan lewatkan jadwal vaksinasi penting bagi anak anjing Anda untuk melindunginya dari parvovirus dan distemper.', date: '18 May 2026' },
    { slug: 'mengenal-penyakit-scabies', title: 'Mengenal Scabies pada Kelinci: Penyebab, Gejala, dan Cara Mengobatinya', excerpt: 'Scabies sangat menular dan menyebabkan gatal luar biasa pada kelinci kesayangan Anda. Temukan solusi pengobatan medisnya.', date: '12 May 2026' }
  ];

  return (
    <div className="bg-slate-50 py-20">
      <div className="container mx-auto px-4 text-center max-w-3xl mb-16">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Blog & Artikel Hewan</h1>
        <p className="text-lg text-slate-600">Dapatkan wawasan medis terpercaya seputar kesehatan hewan kesayangan Anda langsung dari dokter hewan kami.</p>
      </div>

      <div className="container mx-auto px-4 max-w-4xl space-y-8">
        {mockPosts.map((post) => (
          <article key={post.slug} className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4 hover:shadow-md transition-all">
            <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">{post.date}</span>
            <h2 className="text-2xl font-bold text-slate-900 hover:text-teal-600 transition-colors">
              <Link to={`/blog/${post.slug}`}>{post.title}</Link>
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">{post.excerpt}</p>
            <div className="pt-2">
              <Link to={`/blog/${post.slug}`} className="text-sm font-semibold text-teal-600 hover:text-teal-700 transition-all flex items-center gap-1">
                Baca Selengkapnya <span>&rarr;</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
