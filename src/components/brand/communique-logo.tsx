import Image from 'next/image';
import { cn } from '@/lib/utils';

export interface CommuniqueLogoProps {
  className?: string;
  size?: 'default' | 'lg';
}

export function CommuniqueLogo({
  className,
  size = 'default',
}: CommuniqueLogoProps) {
  return (
    <div className={cn('inline-flex items-center', className)}>
      <Image
        src="/images/cq-logo.png"
        alt="Communiqué — Official Soft Skills and Personality Development Society, IIT Kharagpur"
        width={1024}
        height={365}
        loading="eager"
        className={cn(
          'w-auto object-contain select-none',
          size === 'lg' ? 'h-16 sm:h-[72px] lg:h-[82px]' : 'h-13 sm:h-14',
        )}
      />
    </div>
  );
}
