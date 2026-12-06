import type { MaybeRefOrGetter } from "vue";

interface PageSeoOptions {
  title?: MaybeRefOrGetter<string | undefined>;
  description: MaybeRefOrGetter<string>;
  keywords?: MaybeRefOrGetter<string | undefined>;
}

const SITE_NAME = "MyUangGwe";
const DEFAULT_TITLE = "MyUangGwe — Kelola Keuangan dengan Tenang";

/**
 * Page-level SEO: title, description, keywords, Open Graph, Twitter card,
 * and canonical URL. Site-wide defaults live in nuxt.config `app.head`.
 */
export function usePageSeo(options: PageSeoOptions) {
  const requestURL = useRequestURL();
  const route = useRoute();
  const { locale } = useI18n();

  const pageUrl = computed(
    () => new URL(route.path, requestURL.origin).href,
  );
  const imageUrl = computed(() => new URL("/og.png", requestURL.origin).href);

  const title = computed(() => toValue(options.title));
  const description = computed(() => toValue(options.description));
  const keywords = computed(() => toValue(options.keywords));

  const fullTitle = computed(() =>
    title.value ? `${title.value} - ${SITE_NAME}` : DEFAULT_TITLE,
  );

  const ogLocales: Record<string, string> = {
    id: "id_ID",
    en: "en_US",
    jp: "ja_JP",
    my: "ms_MY",
    sg: "en_SG",
  };

  useSeoMeta({
    title,
    description,
    ogTitle: fullTitle,
    ogDescription: description,
    ogUrl: pageUrl,
    ogSiteName: SITE_NAME,
    ogType: "website",
    ogImage: imageUrl,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogLocale: computed(() => ogLocales[locale.value] ?? "id_ID"),
    twitterCard: "summary_large_image",
    twitterTitle: fullTitle,
    twitterDescription: description,
    twitterImage: imageUrl,
  });

  useHead({
    link: [{ rel: "canonical", href: pageUrl }],
    meta: [
      {
        name: "keywords",
        content: computed(() => keywords.value ?? ""),
      },
    ],
  });
}
