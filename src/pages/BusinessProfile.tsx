import React, { useState } from 'react';

const BusinessProfile: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [businessData, setBusinessData] = useState({
    name: 'TransiGO',
    legalName: 'TransiGO S.A. de C.V.',
    description: 'Plataforma de transporte público inteligente que conecta a las personas con opciones de movilidad eficientes y sostenibles.',
    category: 'Transporte',
    website: 'https://www.transigo.com',
    email: 'contacto@transigo.com',
    phone: '+52 55 1234 5678',
    address: {
      street: 'Av. Reforma 123',
      city: 'Ciudad de México',
      state: 'CDMX',
      zipCode: '06600',
      country: 'México',
    },
    socialMedia: {
      facebook: 'https://facebook.com/transigo',
      twitter: 'https://twitter.com/transigo',
      instagram: 'https://instagram.com/transigo',
      linkedin: 'https://linkedin.com/company/transigo',
    },
    businessHours: {
      monday: '6:00 AM - 10:00 PM',
      tuesday: '6:00 AM - 10:00 PM',
      wednesday: '6:00 AM - 10:00 PM',
      thursday: '6:00 AM - 10:00 PM',
      friday: '6:00 AM - 11:00 PM',
      saturday: '7:00 AM - 11:00 PM',
      sunday: '7:00 AM - 9:00 PM',
    },
    services: [
      'Transporte Público',
      'Rutas Urbanas',
      'Servicio Premium',
      'Transporte Corporativo',
    ],
    targetAudience: {
      ageRange: '18-65',
      demographics: 'Estudiantes, trabajadores, familias',
      interests: 'Movilidad, tecnología, sostenibilidad',
    },
    branding: {
      primaryColor: '#2563EB',
      secondaryColor: '#64748B',
      logo: '/api/placeholder/200/100',
      tagline: 'Tu viaje, nuestra pasión',
    },
  });

  const [formData, setFormData] = useState(businessData);

  const handleSave = () => {
    setBusinessData(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData(businessData);
    setIsEditing(false);
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleAddressChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      address: {
        ...prev.address,
        [field]: value,
      },
    }));
  };

  const handleSocialMediaChange = (platform: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      socialMedia: {
        ...prev.socialMedia,
        [platform]: value,
      },
    }));
  };

  const handleBusinessHoursChange = (day: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      businessHours: {
        ...prev.businessHours,
        [day]: value,
      },
    }));
  };

  const days = [
    { key: 'monday', label: 'Lunes' },
    { key: 'tuesday', label: 'Martes' },
    { key: 'wednesday', label: 'Miércoles' },
    { key: 'thursday', label: 'Jueves' },
    { key: 'friday', label: 'Viernes' },
    { key: 'saturday', label: 'Sábado' },
    { key: 'sunday', label: 'Domingo' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Perfil del Negocio</h1>
              <p className="mt-2 text-gray-600">
                Configura la información de tu empresa y servicios
              </p>
            </div>
            <div className="flex space-x-3">
              {!isEditing ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
                >
                  Editar Información
                </button>
              ) : (
                <>
                  <button
                    onClick={handleCancel}
                    className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400 transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={handleSave}
                    className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
                  >
                    Guardar Cambios
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Business Overview */}
          <div className="lg:col-span-1">
            <div className="bg-white shadow rounded-lg p-6">
              <div className="text-center">
                <div className="mx-auto h-20 w-20 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <svg className="h-10 w-10 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {isEditing ? (
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="text-center border border-gray-300 rounded-md px-2 py-1 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                  ) : (
                    businessData.name
                  )}
                </h3>
                <p className="text-sm text-gray-500 mt-1">{businessData.category}</p>
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Descripción</label>
                  {isEditing ? (
                    <textarea
                      rows={4}
                      value={formData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                  ) : (
                    <p className="mt-1 text-sm text-gray-600">{businessData.description}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Tagline</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={formData.branding.tagline}
                      onChange={(e) => handleInputChange('branding', { ...formData.branding, tagline: e.target.value })}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                  ) : (
                    <p className="mt-1 text-sm text-gray-600 italic">"{businessData.branding.tagline}"</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Business Information */}
            <div className="bg-white shadow rounded-lg p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Información del Negocio</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Nombre Legal</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={formData.legalName}
                      onChange={(e) => handleInputChange('legalName', e.target.value)}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                  ) : (
                    <p className="mt-1 text-sm text-gray-600">{businessData.legalName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Categoría</label>
                  {isEditing ? (
                    <select
                      value={formData.category}
                      onChange={(e) => handleInputChange('category', e.target.value)}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="Transporte">Transporte</option>
                      <option value="Tecnología">Tecnología</option>
                      <option value="Servicios">Servicios</option>
                      <option value="Retail">Retail</option>
                    </select>
                  ) : (
                    <p className="mt-1 text-sm text-gray-600">{businessData.category}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Sitio Web</label>
                  {isEditing ? (
                    <input
                      type="url"
                      value={formData.website}
                      onChange={(e) => handleInputChange('website', e.target.value)}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                  ) : (
                    <a href={businessData.website} className="mt-1 text-sm text-blue-600 hover:text-blue-500">
                      {businessData.website}
                    </a>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Email de Contacto</label>
                  {isEditing ? (
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                  ) : (
                    <p className="mt-1 text-sm text-gray-600">{businessData.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Teléfono</label>
                  {isEditing ? (
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                  ) : (
                    <p className="mt-1 text-sm text-gray-600">{businessData.phone}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Address */}
            <div className="bg-white shadow rounded-lg p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Dirección</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700">Calle</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={formData.address.street}
                      onChange={(e) => handleAddressChange('street', e.target.value)}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                  ) : (
                    <p className="mt-1 text-sm text-gray-600">{businessData.address.street}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Ciudad</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={formData.address.city}
                      onChange={(e) => handleAddressChange('city', e.target.value)}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                  ) : (
                    <p className="mt-1 text-sm text-gray-600">{businessData.address.city}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Estado</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={formData.address.state}
                      onChange={(e) => handleAddressChange('state', e.target.value)}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                  ) : (
                    <p className="mt-1 text-sm text-gray-600">{businessData.address.state}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Código Postal</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={formData.address.zipCode}
                      onChange={(e) => handleAddressChange('zipCode', e.target.value)}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                  ) : (
                    <p className="mt-1 text-sm text-gray-600">{businessData.address.zipCode}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">País</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={formData.address.country}
                      onChange={(e) => handleAddressChange('country', e.target.value)}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                  ) : (
                    <p className="mt-1 text-sm text-gray-600">{businessData.address.country}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-white shadow rounded-lg p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Horarios de Atención</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {days.map((day) => (
                  <div key={day.key} className="flex items-center justify-between">
                    <label className="text-sm font-medium text-gray-700 w-20">
                      {day.label}
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={formData.businessHours[day.key as keyof typeof formData.businessHours]}
                        onChange={(e) => handleBusinessHoursChange(day.key, e.target.value)}
                        className="flex-1 ml-4 px-3 py-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-sm"
                        placeholder="9:00 AM - 6:00 PM"
                      />
                    ) : (
                      <span className="text-sm text-gray-600 ml-4">
                        {businessData.businessHours[day.key as keyof typeof businessData.businessHours]}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-white shadow rounded-lg p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Redes Sociales</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Facebook</label>
                  {isEditing ? (
                    <input
                      type="url"
                      value={formData.socialMedia.facebook}
                      onChange={(e) => handleSocialMediaChange('facebook', e.target.value)}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                  ) : (
                    <a href={businessData.socialMedia.facebook} className="mt-1 text-sm text-blue-600 hover:text-blue-500">
                      {businessData.socialMedia.facebook}
                    </a>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Twitter</label>
                  {isEditing ? (
                    <input
                      type="url"
                      value={formData.socialMedia.twitter}
                      onChange={(e) => handleSocialMediaChange('twitter', e.target.value)}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                  ) : (
                    <a href={businessData.socialMedia.twitter} className="mt-1 text-sm text-blue-600 hover:text-blue-500">
                      {businessData.socialMedia.twitter}
                    </a>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Instagram</label>
                  {isEditing ? (
                    <input
                      type="url"
                      value={formData.socialMedia.instagram}
                      onChange={(e) => handleSocialMediaChange('instagram', e.target.value)}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                  ) : (
                    <a href={businessData.socialMedia.instagram} className="mt-1 text-sm text-blue-600 hover:text-blue-500">
                      {businessData.socialMedia.instagram}
                    </a>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">LinkedIn</label>
                  {isEditing ? (
                    <input
                      type="url"
                      value={formData.socialMedia.linkedin}
                      onChange={(e) => handleSocialMediaChange('linkedin', e.target.value)}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    />
                  ) : (
                    <a href={businessData.socialMedia.linkedin} className="mt-1 text-sm text-blue-600 hover:text-blue-500">
                      {businessData.socialMedia.linkedin}
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Services */}
            <div className="bg-white shadow rounded-lg p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Servicios Ofrecidos</h3>
              <div className="space-y-2">
                {businessData.services.map((service, index) => (
                  <div key={index} className="flex items-center">
                    <svg className="h-5 w-5 text-green-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-sm text-gray-600">{service}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessProfile;
