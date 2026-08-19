import React from 'react';
import { 
  Zap, 
  Wrench, 
  Sparkles, 
  Droplets, 
  Hammer, 
  Wind, 
  ShieldCheck, 
  CheckCircle2,
  Clock,
  MapPin,
  Star
} from 'lucide-react';

interface ServiceIconProps {
  name: string;
  className?: string;
}

export const ServiceIcon: React.FC<ServiceIconProps> = ({ name, className = 'w-6 h-6' }) => {
  switch (name.toLowerCase()) {
    case 'airvent':
    case 'ac-repair':
      return <Wind className={className} />;
    case 'zap':
    case 'electrician':
      return <Zap className={className} />;
    case 'wrench':
    case 'plumbing':
      return <Wrench className={className} />;
    case 'sparkles':
    case 'cleaning':
      return <Sparkles className={className} />;
    case 'droplets':
    case 'ro-service':
      return <Droplets className={className} />;
    case 'refrigerator':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="14" height="20" x="5" y="2" rx="2" />
          <path d="M5 10h14" />
          <path d="M9 5v2" />
          <path d="M9 13v3" />
        </svg>
      );
    case 'washingmachine':
    case 'washing-machine':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="16" height="20" x="4" y="2" rx="2" />
          <circle cx="12" cy="13" r="5" />
          <path d="M12 11a2 2 0 1 0 2 2" />
          <circle cx="8" cy="6" r="1" />
          <circle cx="12" cy="6" r="1" />
        </svg>
      );
    case 'hammer':
    case 'carpenter':
      return <Hammer className={className} />;
    case 'shield':
      return <ShieldCheck className={className} />;
    case 'check':
      return <CheckCircle2 className={className} />;
    case 'clock':
      return <Clock className={className} />;
    case 'pin':
      return <MapPin className={className} />;
    case 'star':
      return <Star className={className} />;
    default:
      return <Wrench className={className} />;
  }
};
