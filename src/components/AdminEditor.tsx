// components/AdminEditor.tsx
"use client";

import { useState, useEffect } from 'react';

interface Service {
  slug: string;
  title: string;
  blurb: string;
  icon: string;
  color: string;
  video?: string;
}

interface SiteData {
  services: Service[];
  hero: {
    title: string;
    subtitle: string;
    description: string;
  };
  about: {
    title: string;
    subtitle: string;
    content: string;
    stats: { number: string; text: string }[];
  };
}

export default function AdminEditor() {
  const [siteData, setSiteData] = useState<SiteData>({
    services: [],
    hero: {
      title: "Services that scale from idea to impact",
      subtitle: "Paradox City Inc. — A Group of Companies",
      description: "Events, Tech, Hospitality, Trading, Media, Marketing & Agro — backed by real delivery in Nepal and beyond."
    },
    about: {
      title: "About Paradox City",
      subtitle: "Where innovation meets tradition, creating powerful synergies that drive progress",
      content: "Founded in 2017, Paradox City Inc. emerged as a visionary conglomerate bridging traditional industries with cutting-edge innovation...",
      stats: [
        { number: "50+", text: "Projects" },
        { number: "11+", text: "Countries" },
        { number: "2017", text: "Founded" },
        { number: "13+", text: "Business Units" }
      ]
    }
  });

  const [activeTab, setActiveTab] = useState('services');
  const [editingService, setEditingService] = useState<Service | null>(null);

  // Load data on component mount
  useEffect(() => {
    const savedData = localStorage.getItem('site-data');
    if (savedData) {
      setSiteData(JSON.parse(savedData));
    }
  }, []);

  // Save data whenever it changes
  useEffect(() => {
    localStorage.setItem('site-data', JSON.stringify(siteData));
  }, [siteData]);

  // Service Management
  const addService = () => {
    const newService: Service = {
      slug: '',
      title: '',
      blurb: '',
      icon: '',
      color: '#1e40af'
    };
    setEditingService(newService);
  };

  const saveService = (service: Service) => {
    if (editingService) {
      // Update existing service
      setSiteData(prev => ({
        ...prev,
        services: prev.services.map(s => s.slug === editingService.slug ? service : s)
      }));
    } else {
      // Add new service
      setSiteData(prev => ({
        ...prev,
        services: [...prev.services, service]
      }));
    }
    setEditingService(null);
  };

  const deleteService = (slug: string) => {
    setSiteData(prev => ({
      ...prev,
      services: prev.services.filter(s => s.slug !== slug)
    }));
  };

  return (
    <div className="container-xxl py-8">
      {/* Tabs */}
      <div className="flex border-b border-white/20 mb-6">
        {['services', 'hero', 'about', 'global'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 font-medium capitalize ${
              activeTab === tab 
                ? 'text-white border-b-2 border-blue-400' 
                : 'text-white/60 hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Services Tab */}
      {activeTab === 'services' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-white">Services Management</h2>
            <button
              onClick={addService}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
            >
              Add Service
            </button>
          </div>

          {/* Services List */}
          <div className="grid gap-4">
            {siteData.services.map(service => (
              <div key={service.slug} className="bg-white/5 p-4 rounded-lg border border-white/10">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-white font-semibold">{service.title}</h3>
                    <p className="text-white/70 text-sm">{service.blurb}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditingService(service)}
                      className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteService(service.slug)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Service Editor Modal */}
          {editingService && (
            <ServiceEditor
              service={editingService}
              onSave={saveService}
              onCancel={() => setEditingService(null)}
            />
          )}
        </div>
      )}

      {/* Hero Section Tab */}
      {activeTab === 'hero' && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-white">Hero Section</h2>
          <TextInput
            label="Title"
            value={siteData.hero.title}
            onChange={(value) => setSiteData(prev => ({
              ...prev,
              hero: { ...prev.hero, title: value }
            }))}
          />
          <TextInput
            label="Subtitle"
            value={siteData.hero.subtitle}
            onChange={(value) => setSiteData(prev => ({
              ...prev,
              hero: { ...prev.hero, subtitle: value }
            }))}
          />
          <TextAreaInput
            label="Description"
            value={siteData.hero.description}
            onChange={(value) => setSiteData(prev => ({
              ...prev,
              hero: { ...prev.hero, description: value }
            }))}
          />
        </div>
      )}

      {/* About Section Tab */}
      {activeTab === 'about' && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-white">About Section</h2>
          <TextInput
            label="Title"
            value={siteData.about.title}
            onChange={(value) => setSiteData(prev => ({
              ...prev,
              about: { ...prev.about, title: value }
            }))}
          />
          <TextInput
            label="Subtitle"
            value={siteData.about.subtitle}
            onChange={(value) => setSiteData(prev => ({
              ...prev,
              about: { ...prev.about, subtitle: value }
            }))}
          />
          <TextAreaInput
            label="Content"
            value={siteData.about.content}
            onChange={(value) => setSiteData(prev => ({
              ...prev,
              about: { ...prev.about, content: value }
            }))}
          />
        </div>
      )}
    </div>
  );
}

// Helper Components
function TextInput({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <div>
      <label className="block text-white text-sm mb-2">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-white/50"
      />
    </div>
  );
}

function TextAreaInput({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <div>
      <label className="block text-white text-sm mb-2">{label}</label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={4}
        className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-white/50 resize-none"
      />
    </div>
  );
}

function ServiceEditor({ service, onSave, onCancel }: { service: Service; onSave: (service: Service) => void; onCancel: () => void }) {
  const [formData, setFormData] = useState<Service>(service);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-gray-800 p-6 rounded-lg w-full max-w-md">
        <h3 className="text-xl font-bold text-white mb-4">
          {service.slug ? 'Edit Service' : 'Add Service'}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <TextInput
            label="Slug"
            value={formData.slug}
            onChange={(value) => setFormData(prev => ({ ...prev, slug: value }))}
          />
          <TextInput
            label="Title"
            value={formData.title}
            onChange={(value) => setFormData(prev => ({ ...prev, title: value }))}
          />
          <TextAreaInput
            label="Blurb"
            value={formData.blurb}
            onChange={(value) => setFormData(prev => ({ ...prev, blurb: value }))}
          />
          <TextInput
            label="Icon (Emoji)"
            value={formData.icon}
            onChange={(value) => setFormData(prev => ({ ...prev, icon: value }))}
          />
          <TextInput
            label="Color"
            value={formData.color}
            onChange={(value) => setFormData(prev => ({ ...prev, color: value }))}
          />
          <div className="flex gap-2">
            <button
              type="submit"
              className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
            >
              Save
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}