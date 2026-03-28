import { cn } from '../lib/utils';

export default function Logo({ className, variant = 'default' }: { className?: string, variant?: 'default' | 'footer' }) {
  return (
    <div className={cn("flex items-center group", className)}>
      <img 
        src="https://ais-dev-tvnu7zh2nrphbio3es3ir7-257325058739.europe-west1.run.app/logo.png" 
        alt="O.E.M MINING SOLUTIONS"
        className={cn(
          "object-contain transition-transform group-hover:scale-105",
          variant === 'footer' ? 'h-12' : 'h-16'
        )}
        referrerPolicy="no-referrer"
        onError={(e) => {
          // Fallback if the image fails to load from the dev URL
          e.currentTarget.src = "https://picsum.photos/seed/mining-logo/200/80?grayscale";
        }}
      />
    </div>
  );
}
