export function applaud<T extends { likes: number }>(item: T) {
  return { ...item, likes: item.likes + 1 };
}
