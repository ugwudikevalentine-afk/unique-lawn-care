import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 py-20 text-center">
      <p className="font-heading text-8xl md:text-9xl font-bold text-primary-lightest mb-4">
        404
      </p>
      <h1 className="font-heading text-3xl md:text-4xl font-bold text-neutral-900 dark:text-neutral-50 mb-4">
        Page Not Found
      </h1>
      <p className="text-neutral-700 dark:text-neutral-200 text-lg max-w-md mb-10 leading-relaxed">
        The page you are looking for does not exist or has been moved. Let us
        help you find what you need.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <Button href="/" variant="primary" size="lg">
          Back to Home
        </Button>
        <Button href="/contact" variant="secondary" size="lg">
          Get a Free Estimate
        </Button>
      </div>
    </div>
  );
}