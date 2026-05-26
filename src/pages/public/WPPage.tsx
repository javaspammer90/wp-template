import React from 'react';
import { useParams } from 'react-router-dom';

export const WPPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <article className="prose prose-slate lg:prose-lg mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-6 capitalize">
          {slug?.replace('-', ' ') || 'Halaman Dinamis'}
        </h1>
        <p className="text-slate-600 leading-relaxed mb-4">
          Konten halaman ini ditarik secara dinamis dari database WordPress CMS via WordPress REST API v2 (`/wp/v2/pages`).
        </p>
        <p className="text-slate-600 leading-relaxed">
          Ini mempermudah administrator klinik atau tim marketing untuk melakukan update terhadap syarat dan ketentuan, halaman disclaimer, FAQ, atau profil klinik tanpa menyentuh kode React.
        </p>
      </article>
    </div>
  );
};
