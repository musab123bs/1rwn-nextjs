'use client';

import { useEffect } from 'react';

export default function SearchComponent() {
  useEffect(() => {
    const searchInput = document.getElementById('searchInput');
    const alertItems = document.querySelectorAll('.alert-item');
    const emptyState = document.getElementById('emptyState');
    const mainContent = document.querySelector('main');

    if (!searchInput || !emptyState || !mainContent) return;

    const handleSearch = (e: Event) => {
      const target = e.target as HTMLInputElement;
      const term = target.value.toLowerCase();
      let hasResults = false;

      alertItems.forEach(item => {
        const text = item.textContent?.toLowerCase() || '';
        if (text.includes(term)) {
          (item as HTMLElement).style.display = 'block';
          hasResults = true;
        } else {
          (item as HTMLElement).style.display = 'none';
        }
      });

      if (!hasResults && term !== '') {
        mainContent.classList.add('hidden');
        emptyState.classList.remove('hidden');
      } else {
        mainContent.classList.remove('hidden');
        emptyState.classList.add('hidden');
      }
    };

    searchInput.addEventListener('input', handleSearch);

    return () => {
      searchInput.removeEventListener('input', handleSearch);
    };
  }, []);

  return null; // This component doesn't render anything
}