'use client';
import useReportForm from '@/hooks/useReportForm';
import ReportFormView from '@/components/ui/ReportFormView';

export default function ReportForm() {
  const {
    form,
    setField,
    isLocating,
    isSubmitting,
    errorMessage,
    isSubmitted,
    setIsSubmitted,
    handleGetLocation,
    handleFileChange,
    handleSubmit,
    resetForm,
  } = useReportForm();

  const {
    reporterName,
    reporterPhone,
    title,
    description,
    address,
    city,
    latitude,
    longitude,
    previewUrl,
  } = form;

  return (
    <ReportFormView
      reporterName={reporterName}
      reporterPhone={reporterPhone}
      title={title}
      description={description}
      address={address}
      city={city}
      latitude={latitude}
      longitude={longitude}
      previewUrl={previewUrl}
      isLocating={isLocating}
      isSubmitting={isSubmitting}
      errorMessage={errorMessage}
      isSubmitted={isSubmitted}
      onFieldChange={(field, value) => setField(field as keyof typeof form, value)}
      onGetLocation={handleGetLocation}
      onFileChange={handleFileChange}
      onSubmit={handleSubmit}
      onResetSubmitState={() => {
        resetForm();
        setIsSubmitted(false);
      }}
    />
  );
}
