import React from "react";
import { Product } from "../data/sample";
import ProductRow from "./ProductRow";

export interface ProductTableProps {
  products: Product[];
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

const ProductTable = ({ products , onDelete, onEdit}: ProductTableProps) => {
  return (
    <div>
      <table data-testid="product-table">
        <thead>
          <tr>
            <td>Tên</td>
            <td>SKU</td>
            <td>Danh mục</td>
            <td>Giá</td>
            <td>Tồn kho</td>
            <td>Trạng thái</td>
            <td>Thao tác</td>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <ProductRow key={p.id} product={p} onDelete={onDelete} onEdit={onEdit}></ProductRow>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;
