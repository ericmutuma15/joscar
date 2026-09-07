export const business = {
  name: 'Joscar Grill House',
  location: 'Behind Susu Center, Machakos, Kenya',
  phone: '+254798244545',
  displayPhone: '+254 (798) 244-545',
  description: 'In-house dining, outside catering and bar service in Machakos, Kenya.'
}

export const siteUrl = () =>
  (import.meta.env.VITE_SITE_URL || window.location.origin).replace(/\/$/, '')
