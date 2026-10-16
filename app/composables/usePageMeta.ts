export function usePageMeta(title: string, description: string) {
  useSeoMeta({
    title: `${title} | Hearth & Flow`,
    description,
    ogTitle: `${title} | Hearth & Flow`,
    ogDescription: description,
    twitterCard: 'summary_large_image'
  })
}
