export interface HeroSceneOptions { roseSrc?: string }
export interface HeroSceneApi { setWind(v: number): void; setPaused(p: boolean): void; destroy(): void }
export function createHeroScene(hero: HTMLElement, canvas: HTMLCanvasElement, opts?: HeroSceneOptions): HeroSceneApi;
