import data from "../data/data.json";

export interface LinkType {
  name: string;
  href: string;
  has_dropdown?: boolean;
}

export interface HeaderData {
  logo_text: string;
  logo: string;
  links: LinkType[];
  phone: string;
  phone_label: string;
  phone_href: string;
  button_text: string;
  button_href: string;
  menu_toggle_aria: string;
  close_aria: string;
}

export interface FooterData {
  logo_text: string;
  logo: string;
  quick_links_title: string;
  quick_links?: LinkType[];
  headline: string;
  headline_highlight: string;
  headline_href: string;
  address: string;
  phone: string;
  phone_href: string;
  email: string;
  email_href: string;
  socials_label: string;
  socials: LinkType[];
  copyright: string;
  powered_by?: LinkType;
}

export interface BackToTopData {
  aria_label: string;
}

export interface HeroSectionData {
  id: string;
  eyebrow: string;
  title_start: string;
  title_highlight: string;
  title_end: string;
  description: string;
  button_text: string;
  button_href: string;
  image: string;
  image_alt: string;
  stat_value: string;
  stat_label: string;
  avatars: string[];
}

export interface AboutSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  title_end: string;
  description: string;
  button_text: string;
  button_href: string;
  image_main: string;
  image_main_alt: string;
  image_inset: string;
  image_inset_alt: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
}

export interface ServicesSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  subtitle: string;
  image: string;
  image_alt: string;
  items: ServiceItem[];
}

export interface WhySectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  description: string;
  image_main: string;
  image_main_alt: string;
  image_inset: string;
  image_inset_alt: string;
  stats: { icon: string; value: string; label: string }[];
}

export interface TestimonialItem {
  name: string;
  role: string;
  avatar: string;
  rating: number;
  quote: string;
}

export interface TestimonialsSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  title_end: string;
  subtitle: string;
  image: string;
  image_alt: string;
  autoplay_ms: number;
  prev_aria: string;
  next_aria: string;
  dot_aria: string;
  items: TestimonialItem[];
}

export interface GalleryItem {
  image: string;
  alt: string;
  label: string;
}

export interface GallerySectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_highlight: string;
  subtitle: string;
  load_more: string;
  open_aria: string;
  close_aria: string;
  prev_aria: string;
  next_aria: string;
  items: GalleryItem[];
}

export interface CtaBannerSectionData {
  image: string;
  image_alt: string;
  text: string;
  phone: string;
  phone_href: string;
}

export interface ContactSectionData {
  id: string;
  eyebrow: string;
  title: string;
  title_underline?: string;
  title_highlight: string;
  map_embed: string;
  map_title: string;
  map_open_label?: string;
  map_open_href?: string;
  form_title: string;
  name_label?: string;
  name_placeholder: string;
  email_label?: string;
  email_placeholder: string;
  phone_label?: string;
  phone_placeholder: string;
  date_placeholder: string;
  service_placeholder: string;
  service_options: string[];
  message_label?: string;
  message_placeholder: string;
  submit_button: string;
  error_required: string;
  success_title: string;
  success_message: string;
  reset_button: string;
}

export const siteJson = data;
export const common = data.common;
export const template =
  data.categories.HomeServices.templateComponents["template-1"];
export const pages = template.pages;
export const sections = template.sections;
