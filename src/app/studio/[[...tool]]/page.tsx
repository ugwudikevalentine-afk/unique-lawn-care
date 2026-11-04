'use client';

import { NextStudio } from 'next-sanity/studio';
import config from '../../../../sanity.config';
import { projectId } from '@/sanity/env';
import { UploadCloud, Key, CheckCircle2, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

export default function StudioPage() {
  const isConfigured = projectId && projectId !== 'demo-project-id';

  if (isConfigured) {
    return <NextStudio config={config} />;
  }

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full bg-white dark:bg-neutral-800 rounded-2xl shadow-xl border border-neutral-200 dark:border-neutral-700 p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-primary/10 dark:bg-primary/20 flex items-center justify-center text-primary dark:text-primary-light">
            <UploadCloud className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold font-heading">Oakline Outdoor CMS Studio</h1>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">Visual Image Uploader & Content Dashboard</p>
          </div>
        </div>

        <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 mb-8">
          <div className="flex gap-3">
            <Sparkles className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div className="text-sm text-amber-900 dark:text-amber-200">
              <span className="font-semibold">One-Time Setup Required:</span> Connect your free Sanity.io account to enable live image uploading, photo focal-point cropping, and portfolio editing.
            </div>
          </div>
        </div>

        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Key className="w-5 h-5 text-primary dark:text-primary-light" />
          3 Quick Steps to Activate (Free in 60 seconds):
        </h2>

        <ol className="space-y-4 mb-8">
          <li className="flex items-start gap-3 p-3 rounded-lg bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-100 dark:border-neutral-700/50">
            <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">1</span>
            <div className="text-sm">
              <span className="font-semibold">Create a free account at Sanity.io:</span> Go to{' '}
              <a href="https://www.sanity.io" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium inline-flex items-center gap-1">
                sanity.io <ArrowRight className="w-3 h-3" />
              </a>{' '}
              and click "Get Started" (100% free tier includes 10GB photo storage).
            </div>
          </li>

          <li className="flex items-start gap-3 p-3 rounded-lg bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-100 dark:border-neutral-700/50">
            <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">2</span>
            <div className="text-sm">
              <span className="font-semibold">Create a project & copy Project ID:</span> Create a project named "Oakline Outdoor" and copy your 9-character Project ID from your dashboard.
            </div>
          </li>

          <li className="flex items-start gap-3 p-3 rounded-lg bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-100 dark:border-neutral-700/50">
            <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">3</span>
            <div className="text-sm">
              <span className="font-semibold">Add to environment variables:</span> Add the following line to your <code className="bg-neutral-200 dark:bg-neutral-700 px-1.5 py-0.5 rounded text-xs">.env.local</code> file (or Vercel environment settings):
              <pre className="mt-2 p-3 bg-neutral-900 text-neutral-100 rounded-md text-xs font-mono overflow-x-auto">
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id_here
              </pre>
            </div>
          </li>
        </ol>

        <div className="border-t border-neutral-200 dark:border-neutral-700 pt-6 flex items-center justify-between text-xs text-neutral-500">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Local TS Fallback Active (Site operating cleanly with pre-packaged photos)</span>
          </div>
          <a href="/" className="text-primary hover:underline font-medium">Back to Website</a>
        </div>
      </div>
    </div>
  );
}