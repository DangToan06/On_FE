import React, { useEffect, useState } from "react";
import { Product } from "../data/sample";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axiosClient";

interface FormErrors {
  name?: string;
  sku?: string;
  category?: string;
  price?: string;
  stock?: string;
}

interface Category {
  id: string;
  name: string;
}

const Form = () => {
  const { id } = useParams();
  const isEditForm = Boolean(id);
  const navigate = useNavigate();
  const [category, setCategory] = useState<Category[]>([]);

  const [errors, setErrors] = useState<FormErrors>({});

  const [formData, setFormData] = useState({
    name: "",
    sku: "",
    category: "",
    price: 0,
    stock: 0,
    status: "active",
  });

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const res = await api.get("/categories");
        setCategory(res.data || []);
      } catch (error) {
        console.error("Không thể lấy danh mục sản phẩm");
      }
    };

    fetchCategory();
  }, [navigate]);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const res = await api.get(`/products/${id}`);
        const product = res.data;
        setFormData(product);
      } catch (error: any) {
        alert("Không tìm thấy sản phẩm!");
        navigate("/products");
      }
    };

    if (isEditForm) {
      fetchDetail();
    }
  }, [id, isEditForm, navigate]);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Tên sản phẩm không được để trống";
    } else if (formData.name.trim().length < 3) {
      newErrors.name = "Tên sản phẩm phải có ít nhất 3 ký tự";
    }

    if (!formData.sku.trim()) {
      newErrors.sku = "sku không được để trống";
    } else if (!/^[A-Z]{3}-\d{4}$/.test(formData.sku)) {
      newErrors.sku = "SKU có dạng ABC-1111";
    }

    if (!formData.category.trim()) {
      newErrors.category = "Danh mục bắt buộc ohari được chọn";
    }

    const priceNum = Number(formData.price);
    if (isNaN(priceNum)) {
      newErrors.price = "Giá sản phẩm không được để trống";
    } else if (priceNum <= 0) {
      newErrors.price = "Giá sản phẩm phải lớn hơn 0";
    }

    const stockNum = Number(formData.stock);
    if (isNaN(stockNum)) {
      newErrors.stock = "Số lượng tồn kho phải là sô";
    } else if (stockNum < 0 || !Number.isInteger(stockNum)) {
      newErrors.stock = "Tồn kho phải là số nguyên lớn hơn hoặc bằng 0";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    e.preventDefault();
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    if (isEditForm) {
      await api.put(`/products/${id}`, formData);
    } else {
      await api.post("/products", formData);
    }

    navigate("/products");
  };

  return (
    <form data-testid="product-form" onSubmit={handleSubmit} noValidate>
      <div style={{ marginBottom: "12px" }}>
        <label>Tên sản phẩm</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          style={{ border: errors.name ? "1px solid red" : "1px solid #ccc" }}
        />
        {errors.name && (
          <p
            data-testid="field-error-name"
            style={{ color: "red", fontSize: "13px", margin: "4px 0 0" }}
          >
            {errors.name}
          </p>
        )}
      </div>

      <div style={{ marginBottom: "12px" }}>
        <label>SKU</label>
        <input
          type="text"
          name="sku"
          value={formData.sku}
          onChange={handleChange}
          style={{ border: errors.sku ? "1px solid red" : "1px solid #ccc" }}
        />
        {errors.sku && (
          <p
            data-testid="field-error-sku"
            style={{ color: "red", fontSize: "13px", margin: "4px 0 0" }}
          >
            {errors.sku}
          </p>
        )}
      </div>

      <div style={{ marginBottom: "12px" }}>
        <label>Giá (VNĐ)</label>
        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          style={{ border: errors.price ? "1px solid red" : "1px solid #ccc" }}
        />
        {errors.price && (
          <p
            data-testid="field-error-price"
            style={{ color: "red", fontSize: "13px", margin: "4px 0 0" }}
          >
            {errors.price}
          </p>
        )}
      </div>

      <div style={{ marginBottom: "12px" }}>
        <label>Danh mục</label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
        >
          {category.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        {errors.category && (
          <p
            data-testid="field-error-category"
            style={{ color: "red", fontSize: "13px", margin: "4px 0 0" }}
          >
            {errors.category}
          </p>
        )}
      </div>

      <div style={{ marginBottom: "12px" }}>
        <label>Kho</label>
        <input
          type="number"
          name="stock"
          value={formData.stock}
          onChange={handleChange}
          style={{ border: errors.stock ? "1px solid red" : "1px solid #ccc" }}
        />
        {errors.stock && (
          <p
            data-testid="field-error-stock"
            style={{ color: "red", fontSize: "13px", margin: "4px 0 0" }}
          >
            {errors.stock}
          </p>
        )}
      </div>

      <div style={{ marginBottom: "12px" }}>
        <label>Trạng thái</label>
        <select name="status" value={formData.status} onChange={handleChange}>
          <option value="active">Đang bán</option>
          <option value="inactive">Ngừng bán</option>
        </select>
      </div>

      <button type="submit" data-testid="submit-button">Lưu sản phẩm</button>
    </form>
  );
};

export default Form;
