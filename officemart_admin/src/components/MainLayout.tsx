import React from "react";
import { Outlet, useNavigate } from "react-router-dom";

const MainLayout = () => {
    const navigate = useNavigate();

  const handleAdd = () => {
    navigate("products/new")
  };

  return (
    <div>
      <header
        style={{
          paddingLeft: "1rem",
          paddingTop: "1rem",
          paddingBottom: "1rem",
          textAlign: "start",
          fontSize: "2rem",
          fontWeight: "bold",
          background: "#FE2020",
          color: "#ffffff",
        }}
      >
        OfficeMart Admin
      </header>
      <main>
        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
          }}
        >
          <h1>Sản phẩm</h1>
          <button
            data-testid="add-button"
            style={{
              background: "#FE2020",
              color: "#ffffff",
              border: "none",
              padding: "10px 20px",
              borderRadius: "5px",
              margin: "25px 0px",
            }}
            onClick={handleAdd}
          >
            Thêm sản phẩm
          </button>
        </div>

        <Outlet></Outlet>
      </main>
    </div>
  );
};

export default MainLayout;
