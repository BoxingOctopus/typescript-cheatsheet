export interface Settings {
	theme: 'light' | 'dark';
}
export type Loader = (path: string) => Settings;
export const load: Loader = () => ({ theme: 'dark' });
