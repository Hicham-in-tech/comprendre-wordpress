export type Plugin = 'contact' | 'seo' | 'woo'
export type PluginState = Record<Plugin, 'missing' | 'installed' | 'active'>
export const initialPlugins: PluginState = { contact: 'missing', seo: 'missing', woo: 'missing' }
export type PageData = { title: string; body: string }
