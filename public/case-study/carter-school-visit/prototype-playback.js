const clips = [...document.querySelectorAll('[data-prototype-clip]')];

if ('IntersectionObserver' in window && clips.length) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const started = new WeakSet();
  const inView = new Set();
  const playingAutomatically = new Set();

  function stopAutomaticPlayback(clip) {
    if (playingAutomatically.delete(clip)) clip.pause();
  }

  function startVisibleClips() {
    if (reducedMotion.matches || document.hidden) return;

    for (const clip of inView) {
      if (started.has(clip) || !clip.paused) continue;

      started.add(clip);
      playingAutomatically.add(clip);
      clip.muted = true;
      clip.play().catch(() => playingAutomatically.delete(clip));
    }
  }

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.intersectionRatio >= 0.55) {
        inView.add(entry.target);
      } else {
        inView.delete(entry.target);
        stopAutomaticPlayback(entry.target);
      }
    }

    startVisibleClips();
  }, { threshold: 0.55 });

  for (const clip of clips) {
    clip.addEventListener('play', () => started.add(clip));
    clip.addEventListener('pause', () => playingAutomatically.delete(clip));
    clip.addEventListener('ended', () => playingAutomatically.delete(clip));
    observer.observe(clip);
  }

  function respectPlaybackPreferences() {
    if (document.hidden || reducedMotion.matches) {
      for (const clip of playingAutomatically) stopAutomaticPlayback(clip);
    } else {
      startVisibleClips();
    }
  }

  document.addEventListener('visibilitychange', respectPlaybackPreferences);
  reducedMotion.addEventListener('change', respectPlaybackPreferences);
}
