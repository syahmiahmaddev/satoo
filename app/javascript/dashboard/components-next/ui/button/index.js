import { cva } from 'class-variance-authority';

export { default as Button } from './Button.vue';

/**
 * Variants are mapped onto the existing Chatwoot `n-*` design tokens rather
 * than shadcn's stock palette, so these buttons inherit light/dark theming
 * from `_next-colors.scss` and stay visually consistent with `components-next`.
 */
export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium transition-all duration-100 ease-out border-0 outline outline-1 focus-visible:outline-2 focus-visible:outline-n-brand disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default:
          'bg-n-brand text-white hover:brightness-110 outline-transparent',
        destructive:
          'bg-n-ruby-9 text-white hover:bg-n-ruby-10 outline-transparent',
        outline: 'text-n-slate-12 outline-n-strong hover:bg-n-slate-9/10',
        secondary:
          'bg-n-slate-9/10 text-n-slate-12 hover:bg-n-slate-9/20 outline-transparent',
        faded:
          'bg-n-brand/10 text-n-blue-11 hover:bg-n-brand/20 outline-transparent',
        ghost: 'text-n-slate-12 hover:bg-n-alpha-2 outline-transparent',
        link: 'text-n-blue-11 underline-offset-2 hover:underline outline-transparent',
      },
      size: {
        xs: 'h-6 px-2 text-xs',
        sm: 'h-8 px-3 text-sm',
        default: 'h-10 px-4 text-sm',
        lg: 'h-12 px-5 text-base',
        icon: 'h-10 w-10 p-0',
        'icon-sm': 'h-8 w-8 p-0',
        'icon-xs': 'h-6 w-6 p-0',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);
