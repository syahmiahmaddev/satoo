import { cva } from 'class-variance-authority';

export { default as Badge } from './Badge.vue';

export const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium outline outline-1 transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-n-brand/10 text-n-blue-11 outline-transparent',
        secondary: 'bg-n-slate-9/10 text-n-slate-12 outline-transparent',
        destructive: 'bg-n-ruby-9/10 text-n-ruby-11 outline-transparent',
        success: 'bg-n-teal-9/10 text-n-teal-11 outline-transparent',
        warning: 'bg-n-amber-9/10 text-n-amber-11 outline-transparent',
        outline: 'text-n-slate-11 outline-n-weak',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);
