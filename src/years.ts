import { createRegistry, type ModuleMap } from './registry';

/**
 * Adapts a Metro require.context into lazy loaders keyed by file path.
 * @param context - The context returned by require.context.
 * @returns Lazy module loaders for each file the context found.
 */
function toModuleMap(context: RequireContext): ModuleMap {
  return Object.fromEntries(context.keys().map((key) => [key, () => context(key)]));
}

export const registry = createRegistry({
  solutions: toModuleMap(require.context('../years', true, /^\.\/\d{4}\/day\d{2}\/solution\.ts$/)),
  inputs: toModuleMap(require.context('../years', true, /^\.\/\d{4}\/day\d{2}\/input\.ts$/)),
  examples: toModuleMap(require.context('../years', true, /^\.\/\d{4}\/day\d{2}\/example\.ts$/)),
});
