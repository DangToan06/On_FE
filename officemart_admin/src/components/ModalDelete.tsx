import React from "react";

interface ModalDeleteProps {
  productName?: string;
  isDeleting?: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const ModalDelete = ({
  productName,
  isDeleting = false,
  onClose,
  onConfirm,
}: ModalDeleteProps) => {
  return (
    /* Lớp nền tối mờ phủ kín màn hình */
    <div
      data-testid="confirm-modal"
      onClick={onClose} // Bấm ra vùng tối bên ngoài thì đóng modal
      style={{
        position: "fixed",
        inset: 0, // Tương đương top: 0, right: 0, bottom: 0, left: 0
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
    >
      {/* Hộp nội dung trắng ở giữa */}
      <div
        onClick={(e) => e.stopPropagation()} // Chặn sự kiện click xuyên ra lớp nền tối
        style={{
          backgroundColor: "#ffffff",
          borderRadius: "8px",
          padding: "24px",
          width: "90%",
          maxWidth: "400px",
          boxShadow: "0 10px 25px rgba(0, 0, 0, 0.2)",
        }}
      >
        <h3 style={{ margin: "0 0 12px", fontSize: "18px", color: "#1e293b" }}>
          Xác nhận xóa sản phẩm
        </h3>

        <p style={{ margin: "0 0 24px", fontSize: "14px", color: "#475569", lineHeight: "1.5" }}>
          Bạn có chắc chắn muốn xóa sản phẩm{" "}
          {productName ? <strong>"{productName}"</strong> : "này"} không? Hành động này không thể hoàn tác.
        </p>

        {/* Hàng nút bấm Hủy & Xóa */}
        <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
          <button
            type="button"
            data-testid="cancel-delete-button"
            disabled={isDeleting}
            onClick={onClose}
            style={{
              padding: "8px 16px",
              borderRadius: "6px",
              border: "1px solid #cbd5e1",
              backgroundColor: "#ffffff",
              color: "#334155",
              fontWeight: 500,
              cursor: isDeleting ? "not-allowed" : "pointer",
            }}
          >
            Hủy
          </button>

          <button
            type="button"
            data-testid="confirm-delete-button"
            disabled={isDeleting}
            onClick={onConfirm}
            style={{
              padding: "8px 16px",
              borderRadius: "6px",
              border: "none",
              backgroundColor: "#ef4444",
              color: "#ffffff",
              fontWeight: 600,
              cursor: isDeleting ? "not-allowed" : "pointer",
              opacity: isDeleting ? 0.7 : 1,
            }}
          >
            {isDeleting ? "Đang xóa..." : "Xác nhận xóa"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalDelete;