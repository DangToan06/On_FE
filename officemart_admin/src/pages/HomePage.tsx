import React, { useEffect, useState } from "react";
import ProductTable from "../components/ProductTable";
import sampleProducts, { Product } from "../data/sample";
import axios from "axios";
import api from "../api/axiosClient";
import { useNavigate } from "react-router-dom";
import ModalDelete from "../components/ModalDelete";

const HomePage = () => {
  const [productsData, setProductsData] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);
  const [totalPages, setTotalPages] = useState<number>(1);

  const [retryCount, setRetryCount] = useState<number>(0);

  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  const navigate = useNavigate();

  // api
  useEffect(() => {
    // Khởi tạo bộ điều khiển hủy
    const controller = new AbortController();

    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await api.get("/products", {
          params: { page, limit },
          signal: controller.signal,
        });
        setProductsData(res.data.data || []);

        if (res.data.total) {
          setTotalPages(res.data.total);
        } else if (res.data.total) {
          setTotalPages(Math.ceil(res.data.total / limit));
        }
      } catch (error: any) {
        // Bỏ qua lỗi nếu tự động hủy req cũ
        if (axios.isCancel(error) || error.name === "CanceledError") {
          console.log("Đã hủy req cũ!");
          return;
        }
        setError("Không thể tải danh sách sản phẩm");
      } finally {
        // Chỉ tắt loading nếu req chưa bị hủy
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchProducts();

    // Hủy request cũ nếu người dùng bấm chuyển trang liên tục
    return () => controller.abort();
  }, [page, limit, retryCount]);

  const onDelete = (id: number) => {
    setDeleteId(id);
  };

  // Khi bấm "Xác nhận xóa" trong ModalDelete -> gọi API xóa
  const handleConfirmDelete = async () => {
    if (deleteId === null) return;
    try {
      setIsDeleting(true);
      await api.delete(`/products/${deleteId}`);
      setProductsData((prev) => prev.filter((item) => item.id !== deleteId));
      setDeleteId(null); // Đóng modal sau khi xóa xong
    } catch (error) {
      alert("Xóa sản phẩm thất bại!");
    } finally {
      setIsDeleting(false);
    }
  };

  const selectedProduct = productsData.find((p) => p.id === deleteId);

  const hanedleEdit = (id: number) => {
    navigate(`/products/${id}/edit`);
  };

  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      {loading ? (
        <div data-testid="loading">Đang tải...</div>
      ) : error === "" ? (
        productsData.length === 0 ? (
          <div data-testid="empty-state">Danh sách sản phẩm rỗng</div>
        ) : (
          <ProductTable
            products={productsData}
            onDelete={onDelete}
            onEdit={hanedleEdit}
          ></ProductTable>
        )
      ) : (
        <div data-testid="error-message">
          <p>{error}</p>
          <button
            data-testid="retry-button"
            style={{
              background: "red",
              color: "#ffffff",
              padding: "5px 7px",
              border: "none",
              borderRadius: "6px",
            }}
            onClick={() => setRetryCount((prev) => prev + 1)}
          >
            Thử lại
          </button>
        </div>
      )}

      {deleteId !== null && (
        <ModalDelete
          productName={selectedProduct?.name}
          isDeleting={isDeleting}
          onClose={() => setDeleteId(null)}
          onConfirm={handleConfirmDelete}
        />
      )}
    </div>
  );
};

export default HomePage;
