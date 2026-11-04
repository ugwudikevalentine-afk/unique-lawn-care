export function SkipNavigation() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-primary focus:text-white focus:px-4 focus:py-2 focus:rounded-card focus:shadow-elevated focus:text-sm focus:font-semibold"
    >
      Skip to main content
    </a>
  );
}
