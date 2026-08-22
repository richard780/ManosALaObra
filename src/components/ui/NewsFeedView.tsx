'use client';

import {
  Newspaper,
  PlusCircle,
  Image as ImageIcon,
  Send,
  Loader2,
  Clock,
  User,
  Tag,
  X,
} from 'lucide-react';
import { UIButton, UICard, UIInput, UILabel, UISelect, UITextarea } from '@/components/ui';

type NewsPost = {
  id: string;
  title: string;
  content: string;
  image_url?: string;
  author_name: string;
  category: string;
  created_at: string;
};

type NewsFeedViewProps = {
  posts: NewsPost[];
  loading: boolean;
  showModal: boolean;
  submitting: boolean;
  title: string;
  content: string;
  authorName: string;
  category: string;
  imagePreview: string | null;
  onOpenModal: () => void;
  onCloseModal: () => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  onImageChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onFieldChange: (field: 'title' | 'content' | 'authorName' | 'category', value: string) => void;
  onClearImage: () => void;
};

export default function NewsFeedView({
  posts,
  loading,
  showModal,
  submitting,
  title,
  content,
  authorName,
  category,
  imagePreview,
  onOpenModal,
  onCloseModal,
  onSubmit,
  onImageChange,
  onFieldChange,
  onClearImage,
}: NewsFeedViewProps) {
  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-xl bg-mint-100 flex items-center justify-center shrink-0">
            <Newspaper className="text-mint-600 w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Muro de Noticias y Avisos</h2>
            <p className="text-slate-500 text-sm mt-1">
              Información en tiempo real sobre la emergencia, jornadas de ayuda y reconstrucción.
            </p>
          </div>
        </div>

        <UIButton onClick={onOpenModal} size="md" className="shrink-0" leftIcon={<PlusCircle className="w-4 h-4" />}>
          Publicar Noticia
        </UIButton>
      </div>

      {loading ? (
        <div className="text-center py-12 text-slate-400 flex items-center justify-center gap-2">
          <Loader2 className="w-5 h-5 animate-spin text-mint-500" />
          Cargando publicaciones...
        </div>
      ) : posts.length === 0 ? (
        <div className="bg-white border border-slate-100 rounded-2xl p-8 text-center text-slate-500">
          <Newspaper className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p className="font-medium text-slate-700">Aún no hay publicaciones en el muro.</p>
          <p className="text-xs text-slate-400 mt-1">Sé el primero en compartir un comunicado o actualización.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {posts.map((post) => {
            const dateFormatted = new Date(post.created_at).toLocaleDateString('es-CO', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
            });

            return (
              <article
                key={post.id}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md transition"
              >
                <div>
                  {post.image_url && (
                    <div className="h-48 w-full bg-slate-100 overflow-hidden">
                      <img
                        src={post.image_url}
                        alt={post.title}
                        className="w-full h-full object-cover hover:scale-105 transition duration-300"
                      />
                    </div>
                  )}

                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span className="bg-mint-100 text-mint-950 font-semibold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                        <Tag className="w-3 h-3" />
                        {post.category}
                      </span>
                      <span className="flex items-center gap-1 text-slate-400">
                        <Clock className="w-3 h-3" />
                        {dateFormatted}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 leading-snug">{post.title}</h3>

                    <p className="text-sm text-slate-600 whitespace-pre-line leading-relaxed">
                      {post.content}
                    </p>
                  </div>
                </div>

                <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 text-xs text-slate-500 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-slate-400" />
                  <span>
                    Publicado por: <strong className="text-slate-700">{post.author_name}</strong>
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <UICard className="max-w-lg w-full shadow-2xl overflow-hidden border-slate-100">
            <div className="p-4 bg-white border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-lg flex items-center gap-2 text-slate-900">
                <Newspaper className="w-5 h-5 text-mint-600" />
                Nueva Publicación
              </h3>
              <button
                onClick={onCloseModal}
                aria-label="Cerrar"
                className="text-slate-400 hover:text-slate-700 hover:bg-slate-100 p-1.5 rounded-full transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={onSubmit} className="p-6 space-y-4">
              <div>
                <UILabel required>Título de la noticia / comunicado</UILabel>
                <UIInput
                  type="text"
                  required
                  value={title}
                  onChange={(e) => onFieldChange('title', e.target.value)}
                  placeholder="Ej: Jornada de reconstrucción este sábado"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <UILabel>Categoría</UILabel>
                  <UISelect
                    value={category}
                    onChange={(e) => onFieldChange('category', e.target.value)}
                  >
                    <option value="Aviso Importante">Aviso Importante</option>
                    <option value="Jornada de Ayuda">Jornada de Ayuda</option>
                    <option value="Comunicado Oficial">Comunicado Oficial</option>
                    <option value="Avance de Obra">Avance de Obra</option>
                  </UISelect>
                </div>

                <div>
                  <UILabel>Tu Nombre o Entidad</UILabel>
                  <UIInput
                    type="text"
                    value={authorName}
                    onChange={(e) => onFieldChange('authorName', e.target.value)}
                    placeholder="Ej: Comunidad barrio San Fernando"
                  />
                </div>
              </div>

              <div>
                <UILabel required>Mensaje / Detalle</UILabel>
                <UITextarea
                  rows={4}
                  required
                  value={content}
                  onChange={(e) => onFieldChange('content', e.target.value)}
                  placeholder="Describe brevemente el aviso o comunicado"
                />
              </div>

              <div>
                <UILabel>Fotografía Ilustrativa (Opcional)</UILabel>

                <div className="border-2 border-dashed border-mint-200 rounded-2xl p-3 text-center hover:border-mint-400 transition bg-mint-50/40">
                  {imagePreview ? (
                    <div className="space-y-2">
                      <img
                        src={imagePreview}
                        alt="Vista previa"
                        className="max-h-36 mx-auto rounded-xl object-cover"
                      />
                      <button
                        type="button"
                        onClick={onClearImage}
                        className="text-xs text-rose-600 font-medium hover:underline"
                      >
                        Remover imagen
                      </button>
                    </div>
                  ) : (
                    <label className="cursor-pointer block py-2">
                      <ImageIcon className="w-6 h-6 mx-auto text-mint-400 mb-1" />
                      <span className="text-xs text-slate-600 font-medium block">
                        Adjuntar foto a la noticia
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={onImageChange}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
              </div>

              <div className="pt-2 flex gap-2">
                <UIButton
                  type="button"
                  onClick={onCloseModal}
                  variant="ghost"
                  className="w-1/2"
                >
                  Cancelar
                </UIButton>

                <UIButton type="submit" disabled={submitting} className="w-1/2" leftIcon={submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}>
                  {submitting ? 'Publicando...' : 'Publicar'}
                </UIButton>
              </div>
            </form>
          </UICard>
        </div>
      )}
    </div>
  );
}