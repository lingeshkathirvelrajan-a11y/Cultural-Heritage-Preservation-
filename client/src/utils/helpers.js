import { format, formatDistanceToNow } from 'date-fns';

export const formatDate = (date) => {
  if (!date) return 'N/A';
  return format(new Date(date), 'MMM dd, yyyy');
};

export const formatDateRelative = (date) => {
  if (!date) return '';
  return formatDistanceToNow(new Date(date), { addSuffix: true });
};

export const formatDateFull = (date) => {
  if (!date) return 'N/A';
  return format(new Date(date), 'MMMM dd, yyyy');
};

export const truncateText = (text, length = 100) => {
  if (!text) return '';
  return text.length > length ? `${text.substring(0, length)}...` : text;
};

export const getStatusColor = (status) => {
  switch (status) {
    case 'approved': return 'badge-green';
    case 'rejected': return 'badge-red';
    case 'pending':  return 'badge-yellow';
    default:         return 'badge-buff';
  }
};

export const getRoleColor = (role) => {
  switch (role) {
    case 'admin':      return 'bg-accent-100 text-accent-700';
    case 'researcher': return 'bg-blue-100 text-blue-700';
    case 'visitor':    return 'bg-green-100 text-green-700';
    default:           return 'bg-gray-100 text-gray-700';
  }
};

export const getAvatarUrl = (avatar, name = '') => {
  if (avatar?.url && avatar.url !== '') return avatar.url;
  const initials = name.charAt(0).toUpperCase() || 'U';
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(name || 'User')}&background=F0DC82&color=5C4033&bold=true&size=128`;
};

export const getHeritagePlaceholderImage = (index = 0) => {
  const images = [
    'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600&q=80',
    'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&q=80',
    'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=600&q=80',
    'https://images.unsplash.com/photo-1548013146-72479768bada?w=600&q=80',
    'https://images.unsplash.com/photo-1506461883276-594a12b11cf3?w=600&q=80',
    'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=600&q=80',
  ];
  return images[index % images.length];
};

export const getFestivalPlaceholderImage = (index = 0) => {
  const images = [
    'https://images.unsplash.com/photo-1617306758424-d52bfa6e5a05?w=600&q=80',
    'https://images.unsplash.com/photo-1605883705077-8d3d3cebe78c?w=600&q=80',
    'https://images.unsplash.com/photo-1542596768-5d1d21f1cf98?w=600&q=80',
  ];
  return images[index % images.length];
};

export const getMuseumPlaceholderImage = (index = 0) => {
  const images = [
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600&q=80',
    'https://images.unsplash.com/photo-1526547541286-73a7aaa22f3b?w=600&q=80',
  ];
  return images[index % images.length];
};

export const buildQueryString = (params) => {
  return Object.entries(params)
    .filter(([, v]) => v !== undefined && v !== null && v !== '')
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&');
};

export const indianStates = [
  'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh',
  'Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka',
  'Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram',
  'Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana',
  'Tripura','Uttar Pradesh','Uttarakhand','West Bengal',
  'Andaman and Nicobar Islands','Chandigarh','Dadra and Nagar Haveli',
  'Daman and Diu','Delhi','Jammu and Kashmir','Ladakh','Lakshadweep','Puducherry',
];
