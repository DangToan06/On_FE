import React from "react";
import { Product } from "../data/sample";

export interface ProductRowProps {
  product: Product;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

const ProductRow = ({ product, onDelete, onEdit }: ProductRowProps) => {
  return (
    <tr data-testid="product-row">
      <td>{product.name}</td>
      <td>{product.sku}</td>
      <td>{product.category}</td>
      <td>{product.price.toLocaleString("vi-VN")}đ</td>
      {product.stock === 0 ? (
        <td style={{color: "red"}}>HẾT HÀNG</td>
      ) : (
        <td>{product.stock}</td>
      )}
      {product.status === "active" ? (
        <td data-testid="product-status">
          <span
            style={{
              border: "none",
              borderRadius: "8px",
              padding: "4px 8px",
              background: "green",
              color: "white",
            }}
          >
            Đang bán
          </span>
        </td>
      ) : (
        <td data-testid="product-status"><span
            style={{
              border: "none",
              borderRadius: "8px",
              padding: "4px 8px",
              background: "gray",
              color: "white",
            }}
          >
            Ngừng bán
          </span></td>
      )}

      <td style={{ display: "flex", gap: "10px" }}>
        <button
          data-testid="edit-button"
          style={{
            background: "orange",
            border: "none",
            borderRadius: "3px",
            color: "#ffffff",
            padding: "10px 8px",
          }}
          onClick={() => onEdit(product.id)}
        >
          Sửa
        </button>
        <button
          data-testid="delete-button"
          style={{
            background: "red",
            border: "none",
            borderRadius: "3px",
            color: "#ffffff",
            padding: "10px 8px",
          }}
          onClick={() => onDelete(product.id)}
        >
          Xóa
        </button>
      </td>
    </tr>
  );
};

export default ProductRow;
