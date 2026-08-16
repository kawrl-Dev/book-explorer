import { useEffect, useState } from 'react';
export function useBookDetails(workId) {
  const [result, setResult] = useState({ workId: null, data: null, error: null });

  useEffect(() => {
    if (!workId) return;

    let ignore = false;

    async function loadDetails() {
      try {
        const workResponse = await fetch(`https://openlibrary.org/works/${workId}.json`);
        if (!workResponse.ok) {
          throw new Error('Could not find that book.');
        }
        const work = await workResponse.json();
        let editionCount = null;
        try {
          const editionsResponse = await fetch(
            `https://openlibrary.org/works/${workId}/editions.json?limit=1`,
          );
          if (editionsResponse.ok) {
            const editions = await editionsResponse.json();
            editionCount = editions.size ?? editions.links?.length ?? null;
          }
        } catch {
        }

        if (ignore) return;
        setResult({ workId, data: { ...work, editionCount }, error: null });
      } catch (err) {
        if (ignore) return;
        setResult({ workId, data: null, error: err.message });
      }
    }

    loadDetails();

    return () => {
      ignore = true;
    };
  }, [workId]);

  const loading = result.workId !== workId;

  return {
    data: loading ? null : result.data,
    loading,
    error: loading ? null : result.error,
  };
}
