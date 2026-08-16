export function getWorkId(key) {
  return key?.replace('/works/', '') ?? '';
}

export function getCoverUrl(coverId, size = 'M') {
  return coverId ? `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg` : null;
}

export function formatAuthors(authorNames) {
  if (!authorNames || authorNames.length === 0) return 'Unknown author';
  return authorNames.join(', ');
}
