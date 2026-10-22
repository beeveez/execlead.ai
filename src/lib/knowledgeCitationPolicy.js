// Validates attribution only, not whether an article entails every generated claim.
// Missing/invalid citations must never be replaced with all retrieved articles.
export function resolveKnowledgeCitations(data, articles = []) {
  if (typeof data?.answer !== 'string' || !data.answer.trim()) return null;
  if (!Array.isArray(data.source_slugs) || !data.source_slugs.length) return null;
  const approved = articles.filter((a) => a?.published === true && a.status === 'published' && typeof a.slug === 'string');
  const slugs = [...new Set(data.source_slugs)];
  if (slugs.some((slug) => typeof slug !== 'string' || !approved.some((a) => a.slug === slug))) return null;
  return { answer: data.answer.trim(), sources: slugs.map((slug) => approved.find((a) => a.slug === slug)), slugs };
}