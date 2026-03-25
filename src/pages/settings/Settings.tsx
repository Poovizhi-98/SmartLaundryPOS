import { useState } from "react";
import "../../styles/settings.css";
import Categories from "./Categories";
import Products from "./Products";
import Customers from "./Customers";

const Settings = () => {

  const [tab, setTab] = useState("categories");

  return (
    <div className="settings-container">

      <h2>Settings</h2>

      <div className="settings-tabs">

        <button
          className={tab === "categories" ? "active" : ""}
          onClick={() => setTab("categories")}
        >
          Categories
        </button>

        <button
          className={tab === "products" ? "active" : ""}
          onClick={() => setTab("products")}
        >
          Products
        </button>

        <button
          className={tab === "customers" ? "active" : ""}
          onClick={() => setTab("customers")}
        >
          Customers
        </button>

      </div>

      <div className="settings-content">

        {tab === "categories" && <Categories />}
        {tab === "products" && <Products />}
        {tab === "customers" && <Customers />}

      </div>

    </div>
  );
};

export default Settings;