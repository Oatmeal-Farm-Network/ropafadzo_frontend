import DOMPurify from 'dompurify';

let hooked = false;

/** Sanitize untrusted HTML before dangerouslySetInnerHTML. */
export function sanitizeHtml(html) {
  if (html == null || html === '') return '';
  if (!hooked) {
    DOMPurify.addHook('afterSanitizeAttributes', (node) => {
      if (node.tagName === 'A' && node.getAttribute('href')) {
        node.setAttribute('target', '_blank');
        node.setAttribute('rel', 'noopener noreferrer');
      }
    });
    hooked = true;
  }
  return DOMPurify.sanitize(String(html), {
    ADD_ATTR: ['target'],
    FORBID_TAGS: ['style', 'form', 'input', 'iframe'],
  });
}
