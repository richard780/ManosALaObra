'use client';

import React from 'react';
import useProfessionalDirectory from '@/hooks/useProfessionalDirectory';
import ProfessionalDirectoryView from '@/components/ui/ProfessionalDirectoryView';

export default function ContractorsDirectory() {
  const {
    loading,
    selectedSpecialty,
    setSelectedSpecialty,
    searchTerm,
    setSearchTerm,
    showModal,
    setShowModal,
    form,
    setField,
    submitting,
    filteredContractors,
    handleSubmit,
    SPECIALTIES,
  } = useProfessionalDirectory();

  const {
    fullName,
    specialty,
    phone,
    city,
    experienceYears,
    description,
  } = form;

  return (
    <ProfessionalDirectoryView
      loading={loading}
      selectedSpecialty={selectedSpecialty}
      searchTerm={searchTerm}
      showModal={showModal}
      form={{
        fullName,
        specialty,
        phone,
        city,
        experienceYears,
        description,
      }}
      submitting={submitting}
      filteredContractors={filteredContractors}
      specialties={SPECIALTIES}
      onSelectedSpecialtyChange={setSelectedSpecialty}
      onSearchTermChange={setSearchTerm}
      onOpenModal={() => setShowModal(true)}
      onCloseModal={() => setShowModal(false)}
      onFormFieldChange={setField}
      onSubmit={handleSubmit}
    />
  );
}