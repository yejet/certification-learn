/**
 * The item that comes next in the exam's own order, passing over the ones already done.
 * `from` is where the reader is; with `inclusive` that item counts too, if it is still to do.
 */
export function nextInOutline<T extends { id: string; pos: number }>(items: T[], from: string | undefined, isTodo: (it: T) => boolean, inclusive = false): T | undefined {
  const at = items.find((i) => i.id === from)?.pos;
  if (at === undefined) return undefined;
  let next: T | undefined;
  for (const it of items) {
    if ((it.pos > at || (inclusive && it.pos === at)) && (!next || it.pos < next.pos) && isTodo(it)) next = it;
  }
  return next;
}
