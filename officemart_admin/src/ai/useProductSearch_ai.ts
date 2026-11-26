// Mục 4.3.4 – KHÔNG SỬA FILE NÀY.
// Mã do một trợ lý AI sinh theo yêu cầu:
// "Viết custom hook tải danh sách sản phẩm theo từ khoá, danh mục, trạng thái và trang."
import { useEffect, useState } from 'react';
import api from '../api/axiosClient';
import type { Product } from '../data/sample';

export interface ProductSearchParams {
  q?: string;
  category?: string;
  status?: string;
  page?: number;
  limit?: number;
}

interface ProductListResponse {
  data: Product[];
  total: number;
}

export default function useProductSearch(params: ProductSearchParams) {
  const [data, setData] = useState<Product[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const res = await api.get<ProductListResponse>('/products', { params });
        setData(res.data.data);
        setTotal(res.data.total);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [params.q, params.category, params.status, params.page]);

  return { data, total, loading, error };
}
