import { useEffect, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { supabase } from '@/lib/supabase';

// Tipo para cada publicación del muro
type NewsPost = {
  id: string;
  title: string;
  content: string;
  image_url?: string;
  author_name: string;
  category: string;
  created_at: string;
};

// Estado del formulario
type NewsFormState = {
  title: string;
  content: string;
  authorName: string;
  category: string;
  imageFile: File | null;
  imagePreview: string | null;
};

export default function useNewsFeed() {
  // Lista de publicaciones cargadas desde Supabase
  const [posts, setPosts] = useState<NewsPost[]>([]);

  // Estado de carga de publicaciones
  const [loading, setLoading] = useState(true);

  // Si el modal está abierto
  const [showModal, setShowModal] = useState(false);

  // Si el formulario está enviándose
  const [submitting, setSubmitting] = useState(false);

  // Estado centralizado del formulario
  const [form, setForm] = useState<NewsFormState>({
    title: '',
    content: '',
    authorName: '',
    category: 'Aviso Importante',
    imageFile: null,
    imagePreview: null,
  });

  // Función genérica para actualizar cualquier campo del formulario
  const setField = <K extends keyof NewsFormState>(
    field: K,
    value: NewsFormState[K]
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Reinicia el formulario después de enviar
  const resetForm = () => {
    setForm({
      title: '',
      content: '',
      authorName: '',
      category: 'Aviso Importante',
      imageFile: null,
      imagePreview: null,
    });
  };

  // Carga todas las noticias desde la tabla "posts"
  const fetchPosts = async () => {
    setLoading(true);

    try {
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      setPosts(data || []);
    } catch (err) {
      console.error('Error al cargar noticias:', err);
    } finally {
      setLoading(false);
    }
  };

  // Ejecuta la carga al montar el componente
  useEffect(() => {
    fetchPosts();
  }, []);

  // Maneja la selección de una imagen y genera su preview
  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setField('imageFile', file);
    setField('imagePreview', URL.createObjectURL(file));
  };

  // Envío del formulario: sube imagen y guarda la publicación
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      let imageUrl: string | null = null;

      // Si el usuario eligió imagen, la sube a Supabase Storage
      if (form.imageFile) {
        const extension = form.imageFile.name.split('.').pop();
        const fileName = `news-${Date.now()}.${extension}`;
        const filePath = `noticias/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('danos-fotos')
          .upload(filePath, form.imageFile);

        if (uploadError) throw uploadError;

        const { data } = supabase.storage
          .from('danos-fotos')
          .getPublicUrl(filePath);

        imageUrl = data.publicUrl;
      }

      // Inserta la publicación en la tabla "posts"
      const { error: insertError } = await supabase.from('posts').insert([
        {
          title: form.title,
          content: form.content,
          author_name: form.authorName || 'Comunidad',
          category: form.category,
          image_url: imageUrl,
        },
      ]);

      if (insertError) throw insertError;

      // Limpia el formulario y cierra el modal
      resetForm();
      setShowModal(false);

      // Vuelve a recargar la lista para que aparezca la nueva noticia
      await fetchPosts();
    } catch (err) {
      console.error('Error al publicar noticia:', err);
      alert('Error al publicar la noticia. Inténtalo de nuevo.');
    } finally {
      setSubmitting(false);
    }
  };

  // Devuelve todo lo que necesita el componente
  return {
    posts,
    loading,
    showModal,
    setShowModal,
    form,
    setField,
    submitting,
    handleImageChange,
    handleSubmit,
    fetchPosts,
  };
}