/**
 * role-visuals — curriculum job-family → pill category → illustration mapping.
 *
 * The 6 categories are the validated grouping for both the learning-journey nav
 * (pills) and the illustrations. Role names match JOB_FUNCTIONS_DETAILED.
 */

export interface RoleCategory {
  id: string;
  label: string;
  /** Theme color for the pill dot. */
  dot: string;
  roles: string[];
}

export const ROLE_CATEGORIES: RoleCategory[] = [
  {
    id: 'ops-finance',
    label: 'Operations & Finance',
    dot: 'var(--visual-gold)',
    roles: ['Accounting', 'Finance', 'Analytics', 'Operations'],
  },
  {
    id: 'eng-data',
    label: 'Engineering & Data',
    dot: 'var(--visual-plum)',
    roles: ['Engineering', 'Engineering Management', 'Machine Learning', 'IT Systems'],
  },
  {
    id: 'product-design',
    label: 'Product & Design',
    dot: 'var(--visual-rose)',
    roles: ['Product', 'Product Design', 'Brand'],
  },
  {
    id: 'growth-marketing',
    label: 'Growth & Marketing',
    dot: 'var(--visual-gold)',
    roles: ['Marketing', 'Advertising', 'Growth', 'Content'],
  },
  {
    id: 'revenue-customer',
    label: 'Revenue & Customer',
    dot: 'var(--visual-rose)',
    roles: ['Sales', 'Revenue Operations', 'Customer Support', 'Customer Success'],
  },
  {
    id: 'people-leadership',
    label: 'People & Leadership',
    dot: 'var(--visual-plum)',
    roles: ['Leadership', 'People Ops', 'Recruiting', 'Legal'],
  },
];

const ROLE_TO_CATEGORY = new Map<string, RoleCategory>();
for (const cat of ROLE_CATEGORIES) for (const r of cat.roles) ROLE_TO_CATEGORY.set(r, cat);

/** "Product Design" -> "product_design" (matches public/assets/roles/engraved/<key>.webp). */
export function roleImageKey(name: string): string {
  return name.toLowerCase().replace(/\s+/g, '_');
}

/** Public path to a role illustration. */
export function roleImageSrc(name: string): string {
  return `/assets/roles/engraved/${roleImageKey(name)}.webp`;
}

export function roleCategoryId(name: string): string {
  return ROLE_TO_CATEGORY.get(name)?.id ?? 'product-design';
}
