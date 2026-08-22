'use client';
import useNewsFeed from '@/hooks/useNewsFeed';
import NewsFeedView from '@/components/ui/NewsFeedView';

export default function NewsFeedComponent() {
  const {
    posts,
    loading,
    showModal,
    setShowModal,
    form,
    setField,
    submitting,
    handleImageChange,
    handleSubmit,
  } = useNewsFeed();

  const { title, content, authorName, category, imagePreview } = form;

  return (
    <NewsFeedView
      posts={posts}
      loading={loading}
      showModal={showModal}
      submitting={submitting}
      title={title}
      content={content}
      authorName={authorName}
      category={category}
      imagePreview={imagePreview}
      onOpenModal={() => setShowModal(true)}
      onCloseModal={() => setShowModal(false)}
      onSubmit={handleSubmit}
      onImageChange={handleImageChange}
      onFieldChange={(field, value) => setField(field, value)}
      onClearImage={() => {
        setField('imageFile', null);
        setField('imagePreview', null);
      }}
    />
  );
}