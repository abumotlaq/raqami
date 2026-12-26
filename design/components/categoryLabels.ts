export function getCategoryLabel(category: string): string {
  const labels: Record<string, string> = {
    'كتب إلكترونية': 'E-books',
    'قوالب تصميم': 'Design Templates',
    'أكواد برمجية': 'Code & Scripts',
    'مؤثرات صوتية': 'Sound Effects',
  }
  return labels[category] ?? category
}
