export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/en/privacy-policy', label: 'Privacy Policy', pageFile: 'PrivacyPolicyPage' },
  { path: '/en/terms-of-use', label: 'Terms of Use', pageFile: 'TermsOfUsePage' },
];
