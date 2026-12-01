/* Ref callback for thumbnails drawn with object-fit: contain inside a .al-win-shot frame.
   Works out which edges of the picture stop short of the frame ("wide" images leave bands
   above and below, "tall" ones leave bars at the sides) and tags the <img> with data-fit,
   so CSS can feather just those edges into the blurred backdrop. An exact fit gets no feather. */
export function markFit(el: HTMLImageElement | null): void {
  if (!el) return;
  const apply = () => {
    const frame = el.closest<HTMLElement>(".al-win-shot");
    if (!frame || !el.naturalWidth || !frame.clientHeight) return;
    const frameRatio = frame.clientWidth / frame.clientHeight;
    const imgRatio = el.naturalWidth / el.naturalHeight;
    el.dataset.fit = imgRatio > frameRatio * 1.015 ? "wide" : imgRatio < frameRatio / 1.015 ? "tall" : "exact";
  };
  if (el.complete) apply();
  else el.addEventListener("load", apply, { once: true });
}
