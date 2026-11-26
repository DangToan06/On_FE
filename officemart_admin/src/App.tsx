// HOAN_THIEN: dựng bố cục trang và khai báo các route theo đề (Mục 4.1, 4.2, 4.3).

import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "./components/MainLayout";
import HomePage from "./pages/HomePage";
import Form from "./components/Form";

// Xoá đoạn return bên dưới khi bắt đầu làm bài.
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Navigate to="/products" replace />}></Route>
        <Route path="products" element={<HomePage />}/>
        <Route path="products/new" element={<Form />}/>
        <Route path="products/:id/edit" element={<Form />}/>
      </Route>
    </Routes>
  );
}
