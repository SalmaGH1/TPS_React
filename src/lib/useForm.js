import { useState } from 'react';

export default function useForm(initial) {
  const [v, setV] = useState(initial);
  const set = (key, value) => setV((prev) => ({ ...prev, [key]: value }));
  const on = (key) => (e) => set(key, e.target.value);
  return { v, set, on, setV };
}
