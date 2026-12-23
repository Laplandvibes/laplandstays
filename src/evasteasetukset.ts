import type { Evasteasetukset } from './shared/evasteet/asetukset';

/** Sivuston laplandstays.com evästeasetukset. Kaikki muu evästelipusta on verkoston yhteistä (src/shared/evasteet). */
export const EVASTEET: Evasteasetukset = {
  avain: 'laplandstays_cookie_consent',
  ryhmat: [{ tunnus: 'analytics' }, { tunnus: 'marketing' }],
  kaytanto: '/cookie-policy',
  domain: 'laplandstays.com',
  palvelut: {
    googleAnalytics: 'G-J7N7QTW8LJ',
    getYourGuide: 'VRMKD7N',
  },
};
