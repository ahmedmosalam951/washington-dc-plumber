import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Re-export from data for convenience
export {
  PHONE_HREF,
  PHONE_NUMBER,
  SMS_HREF,
  EMAIL,
  EMAIL_HREF,
  WHATSAPP_HREF,
  COMPANY_NAME,
  LICENSE,
} from './data'
