import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_PORTFOLIO_DATA } from '../data/defaultPortfolio';
import type { CaseStudy, PortfolioData, ProfileData, Testimonial } from '../types/portfolio';

const STORAGE_KEY = 'obatech_portfolio_v3';

function mergeWithDefaults(parsed: Partial<PortfolioData>): PortfolioData {
  return {
    profile: {
      ...DEFAULT_PORTFOLIO_DATA.profile,
      ...(parsed.profile ?? {}),
      portraitUrl:
        parsed.profile?.portraitUrl === '/assets/aistudio/my_pic_cd04e881.jfif'
          ? DEFAULT_PORTFOLIO_DATA.profile.portraitUrl
          : parsed.profile?.portraitUrl ?? DEFAULT_PORTFOLIO_DATA.profile.portraitUrl,
      metrics:
        Array.isArray(parsed.profile?.metrics) && parsed.profile.metrics.length === 4
          ? parsed.profile.metrics
          : DEFAULT_PORTFOLIO_DATA.profile.metrics,
    },
    services:
      Array.isArray(parsed.services) && parsed.services.length > 0
        ? parsed.services
        : DEFAULT_PORTFOLIO_DATA.services,
    caseStudies:
      Array.isArray(parsed.caseStudies) && parsed.caseStudies.length > 0
        ? parsed.caseStudies
        : DEFAULT_PORTFOLIO_DATA.caseStudies,
    testimonials:
      Array.isArray(parsed.testimonials) && parsed.testimonials.length > 0
        ? parsed.testimonials
        : DEFAULT_PORTFOLIO_DATA.testimonials,
  };
}

function loadInitialData(): PortfolioData {
  if (typeof window === 'undefined') {
    return DEFAULT_PORTFOLIO_DATA;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_PORTFOLIO_DATA;
    }
    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    return mergeWithDefaults(parsed);
  } catch {
    return DEFAULT_PORTFOLIO_DATA;
  }
}

export function usePortfolioData() {
  const [data, setData] = useState<PortfolioData>(loadInitialData);
  const [storageWarning, setStorageWarning] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      setStorageWarning(null);
    } catch {
      setStorageWarning(
        'Browser storage is full. Try using smaller uploaded images so changes persist across reloads.'
      );
    }
  }, [data]);

  const updateProfile = useCallback((patch: Partial<ProfileData>) => {
    setData((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        ...patch,
      },
    }));
  }, []);

  const updateCaseStudy = useCallback((id: string, patch: Partial<CaseStudy>) => {
    setData((prev) => ({
      ...prev,
      caseStudies: prev.caseStudies.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    }));
  }, []);

  const addCaseStudy = useCallback((study: CaseStudy) => {
    setData((prev) => ({
      ...prev,
      caseStudies: [...prev.caseStudies, study],
    }));
  }, []);

  const deleteCaseStudy = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      caseStudies: prev.caseStudies.filter((item) => item.id !== id),
    }));
  }, []);

  const updateTestimonial = useCallback((id: string, patch: Partial<Testimonial>) => {
    setData((prev) => ({
      ...prev,
      testimonials: prev.testimonials.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    }));
  }, []);

  const addTestimonial = useCallback((testimonial: Testimonial) => {
    setData((prev) => ({
      ...prev,
      testimonials: [...prev.testimonials, testimonial],
    }));
  }, []);

  const deleteTestimonial = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      testimonials: prev.testimonials.filter((item) => item.id !== id),
    }));
  }, []);

  const resetToDefaults = useCallback(() => {
    setData(DEFAULT_PORTFOLIO_DATA);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage access errors
    }
    setStorageWarning(null);
  }, []);

  return {
    data,
    storageWarning,
    updateProfile,
    updateCaseStudy,
    addCaseStudy,
    deleteCaseStudy,
    updateTestimonial,
    addTestimonial,
    deleteTestimonial,
    resetToDefaults,
  };
}
