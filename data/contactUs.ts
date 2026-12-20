export const maxFileSize = 5 * 1024 * 1024;

export function address(length: 253 | 254 | 255) {
  const domain = [63, 63, 10, length - 200].map(n => 'b'.repeat(n)).join('.');
  return 'a'.repeat(60) + '@' + domain;
}

export const invalidNames = [
  '   ', 'Ada7', 'Ada😀', 'A/B', 'A.B', '-Ada', 'Ada-', '’Ada', 'Ada’',
  'A--B', 'A  B', 'A- B', '\u0301Ada', '<b>Ada</b>', '<script>/*QA*/</script>',
];

export const invalidEmails = [
  'a/b@example.com', 'a\\b@example.com', '<a@example.com>', '<script>/*QA*/</script>@example.com',
];
