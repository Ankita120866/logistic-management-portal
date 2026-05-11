import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../../styles/admin/Shipment.css";

const shipmentsData = [
  {
    id: "SHP001",
    status: "In Transit",
    origin: "New York",
    destination: "Los Angeles",
    eta: "2025-08-20",
    carrier: "DHL",
    product: {
      brand: "GLOBENAUT",
      styleCode: "GN_Loose_Bootcut_Stone",
      idealFor: "Women",
      suitableFor: "Western Wear",
      packOf: "1",
      pattern: "Solid",
      salesPackage: "1 jean",
      fabric: "Pure Cotton",
      color: "Blue",
      fit: "Boot-Leg",
      netQuantity: "1",
      brandColor: "Stone",
      size: "34 Number",
      description:
        "These bootcut jeans are designed for comfort and style, perfect for Western wear. Made with pure cotton fabric, they offer a high-rise fit and a clean look finish.",
      manufacturerInfo:
        "Manufactured by Globenaut Pvt Ltd, India. Customer care: support@globenaut.com",
    },
  },
  {
    id: "SHP002",
    status: "Pending",
    origin: "Chicago",
    destination: "Houston",
    eta: "2025-08-22",
    carrier: "FedEx",
    product: {
      brand: "PEPE JEANS",
      styleCode: "AW_25 straight_fit_34",
      idealFor: "man",
      suitableFor: "Western Wear",
      packOf: "1",
      pattern: "Solid",
      salesPackage: "1 jean",
      fabric: "Pure Cotton",
      color: "Blue",
      fit: "straight fit",
      netQuantity: "1",
      brandColor: "light blue",
      size: "34 Number",
      description:
        "Trendy jeans suitable for all-day comfort. Designed with a straight fit and premium cotton.",
      manufacturerInfo:
          "Manufactured by PEPE JEANS Pvt Ltd, India. Customer care: support@pepejeans.com",
    },
  },
    {
    id: "SHP003",
    status: "delivered",
    origin: "Boston",
    destination: "Miami",
    eta: "2025-08-15",
    carrier: "UPS",
    product: {
      brand: "KS creation ",
      styleCode: "KS_003",
      idealFor: "Women",
      suitableFor: "ethnic Wear",
      packOf: "1",
      pattern: "Embroidered",
      salesPackage: "1 kurti",
      fabric: "Cotton rayon",
      color: "red",
      fit: "Regular",
      netQuantity: "1",
      brandColor: "red",
      size: "small",
      description:
        "Embroidered. Neck. Round. Bottomwear Color. White. Kurta Color. Red. Dupatta Fabric. No Dupatta. Bottom Type. Sharara. Sleeve Length. Short Sleeves. Kurta .",
      manufacturerInfo:
          "Manufactured by KS Creation Pvt Ltd, India. Customer care: support@boston.com",
    },
  },
    {
    id: "SHP004",
    status: "Out for Delivery",
    origin: "Dallas",
    destination: "Seattle",
    eta: "2025-08-18",
    carrier: "BlueDart",
    product: {
      brand: "KALKI FASHION",
      styleCode: "SG330502",
      idealFor: "man",
      suitableFor: "ethnic Wear",
      packOf: "1",
      pattern: "Solid",
      salesPackage: "1 Linen Kurta",
      fabric: "Pure Cotton",
      color: "Beige",
      fit: "Regular",
      netQuantity: "1",
      brandColor: "Beige",
      size: "medium",
      description:
        "A beige ethnic kurta of pure cotton is a versatile and timeless garment, celebrated for its comfort and elegance. The specific details can vary, but certain features are common across most designs.",
        
      manufacturerInfo:
         "Manufactured by KALKI FASHION Pvt Ltd, India. Customer care: support@kalkifashion.com",
    },
  },
];

const ShipmentDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Specifications");

  const shipment = shipmentsData.find((s) => s.id === id);

  if (!shipment) {
    return <p className="no-results">Shipment not found.</p>;
  }

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("http://localhost:3000/shipments", {
          method: "GET",
        });
        const data = await res.json();
        console.log(data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    }
    fetchData();
  }, []);

  return (
    <div className="shipment-details">
      <h2>Shipment Overview</h2>
      <div className="shipment-card big">
        <h3>Shipment ID: {shipment.id}</h3>
        <p><strong>Status:</strong> {shipment.status}</p>
        <p><strong>Origin:</strong> {shipment.origin}</p>
        <p><strong>Destination:</strong> {shipment.destination}</p>
        <p><strong>ETA:</strong> {shipment.eta}</p>
        <p><strong>Carrier:</strong> {shipment.carrier}</p>
      </div>

      {/* Tabs Section */}
      <div className="tabs">
        <button
          className={activeTab === "Specifications" ? "active" : ""}
          onClick={() => setActiveTab("Specifications")}
        >
          Specifications
        </button>
        <button
          className={activeTab === "Description" ? "active" : ""}
          onClick={() => setActiveTab("Description")}
        >
          Description
        </button>
        <button
          className={activeTab === "Manufacturer Info" ? "active" : ""}
          onClick={() => setActiveTab("Manufacturer Info")}
        >
          Manufacturer Info
        </button>
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {activeTab === "Specifications" && (
          <table className="specs-table">
            <tbody>
              <tr><td><strong>Brand</strong></td><td>{shipment.product.brand}</td></tr>
              <tr><td><strong>Style Code</strong></td><td>{shipment.product.styleCode}</td></tr>
              <tr><td><strong>Ideal For</strong></td><td>{shipment.product.idealFor}</td></tr>
              <tr><td><strong>Suitable For</strong></td><td>{shipment.product.suitableFor}</td></tr>
              <tr><td><strong>Pack Of</strong></td><td>{shipment.product.packOf}</td></tr>
              <tr><td><strong>Pattern</strong></td><td>{shipment.product.pattern}</td></tr>
              <tr><td><strong>Sales Package</strong></td><td>{shipment.product.salesPackage}</td></tr>
              <tr><td><strong>Fabric</strong></td><td>{shipment.product.fabric}</td></tr>
              <tr><td><strong>Color</strong></td><td>{shipment.product.color}</td></tr>
              <tr><td><strong>Fit</strong></td><td>{shipment.product.fit}</td></tr>
              <tr><td><strong>Net Quantity</strong></td><td>{shipment.product.netQuantity}</td></tr>
              <tr><td><strong>Brand Color</strong></td><td>{shipment.product.brandColor}</td></tr>
              <tr><td><strong>Size</strong></td><td>{shipment.product.size}</td></tr>
            </tbody>
          </table>
        )}
        {activeTab === "Description" && (
          <div className="description-box">
            <p>{shipment.product.description}</p>
          </div>
        )}
        {activeTab === "Manufacturer Info" && (
          <div className="manufacturer-box">
            <p>{shipment.product.manufacturerInfo}</p>
          </div>
        )}
      </div>

      <button onClick={() => navigate(-1)} className="back-btn">⬅ Back</button>
    </div>
  );
};

export default ShipmentDetails;


