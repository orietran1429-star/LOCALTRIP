export const CATEGORIES = [
  { id: 'culture', label: 'Văn hóa – Lịch sử', color: '#B5573A' },
  { id: 'food', label: 'Ẩm thực', color: '#C58A2B' },
  { id: 'nature', label: 'Thiên nhiên', color: '#2F4A32' },
  { id: 'agri', label: 'Nông nghiệp', color: '#6B7A3A' },
  { id: 'local', label: 'Trải nghiệm địa phương', color: '#5E6B73' },
];
export const catById = (id) => CATEGORIES.find((c) => c.id === id);
