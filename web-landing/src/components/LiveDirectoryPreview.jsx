import React, { useState, useEffect } from "react";
import { getProducts, getShops } from "../services/api";
import { SearchIcon, MapIcon, BottleIcon, ShieldIcon } from "./SvgIcons";

export function LiveDirectoryPreview() {
  const [tab, setTab] = useState("products"); // 'products' or 'shops'
  const [products, setProducts] = useState([]);
  const [shops, setShops] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", "Whisky", "Beer", "Gin", "Rum", "Wine"];

  useEffect(() => {
    async function loadData() {
      const pRes = await getProducts({ search, category });
      setProducts(pRes.data);

      const sRes = await getShops({ search });
      setShops(sRes.data);
    }
    loadData();
  }, [search, category]);

  return (
    <section className="blk" id="directory">
      <div className="wrap">
        <div className="sec-head">
          <span className="kicker">Live Catalog &amp; Store Discovery</span>
          <h2>Explore verified bottles &amp; licensed stores</h2>
          <p>
            Connected directly to our backend directory API with real-time excise pricing and 
            GPS store proximity.
          </p>
        </div>

        {/* Tab switch & Search Bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16, marginBottom: 24 }}>
          <div style={{ display: "flex", gap: 8 }}>
            <button 
              onClick={() => setTab("products")}
              className={`btn ${tab === "products" ? "btn-gold" : "btn-ghost"}`}
              style={{ minHeight: 40, padding: "8px 18px", fontSize: 13 }}
            >
              Liquor Products ({products.length})
            </button>
            <button 
              onClick={() => setTab("shops")}
              className={`btn ${tab === "shops" ? "btn-gold" : "btn-ghost"}`}
              style={{ minHeight: 40, padding: "8px 18px", fontSize: 13 }}
            >
              Licensed Retailers ({shops.length})
            </button>
          </div>

          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <div style={{ position: "relative" }}>
              <input
                type="text"
                placeholder={tab === "products" ? "Search brands, spirits..." : "Search stores or city..."}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--line)",
                  borderRadius: 999,
                  padding: "9px 16px 9px 36px",
                  color: "var(--ink)",
                  fontSize: 13,
                  outline: "none",
                  width: 240
                }}
              />
              <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--ink-3)" }}>
                <SearchIcon size={14} />
              </span>
            </div>
          </div>
        </div>

        {/* Category filter chips for products */}
        {tab === "products" && (
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                style={{
                  background: category === c ? "var(--gold-soft)" : "var(--surface)",
                  borderColor: category === c ? "var(--gold)" : "var(--line)",
                  color: category === c ? "var(--gold)" : "var(--ink-2)",
                  borderWidth: 1,
                  borderStyle: "solid",
                  borderRadius: 999,
                  padding: "6px 14px",
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: "pointer"
                }}
              >
                {c}
              </button>
            ))}
          </div>
        )}

        {/* Products Grid View */}
        {tab === "products" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
            {products.map((p) => (
              <div key={p._id} className="module-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <span style={{ width: 36, height: 36, borderRadius: 10, background: "var(--surface-2)", display: "grid", placeItems: "center", color: "var(--gold)" }}>
                    <BottleIcon size={18} />
                  </span>
                  <span style={{ fontSize: 11, background: "var(--surface-2)", padding: "3px 8px", borderRadius: 6, color: "var(--ink-3)" }}>
                    {p.category}
                  </span>
                </div>
                <div>
                  <h4 style={{ fontSize: 16 }}>{p.name}</h4>
                  <small style={{ color: "var(--ink-3)" }}>{p.brand}</small>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--ink-2)", borderTop: "1px solid var(--line)", paddingTop: 10, marginTop: "auto" }}>
                  <span>{p.bottleSizeMl}ml · {p.abvPercentage}% ABV</span>
                  <b className="mono" style={{ color: "var(--amber-2)", fontSize: 15 }}>₹{p.baseMrp}</b>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Licensed Shops Grid View */}
        {tab === "shops" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
            {shops.map((s) => (
              <div key={s._id} className="module-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <span style={{ width: 36, height: 36, borderRadius: 10, background: "var(--surface-2)", display: "grid", placeItems: "center", color: "var(--amber-2)" }}>
                    <MapIcon size={18} />
                  </span>
                  <span style={{ fontSize: 11, background: "rgba(127,176,105,0.15)", color: "var(--green)", border: "1px solid rgba(127,176,105,0.3)", padding: "3px 8px", borderRadius: 6, fontWeight: 700 }}>
                    ★ {s.rating}
                  </span>
                </div>
                <div>
                  <h4 style={{ fontSize: 16 }}>{s.name}</h4>
                  <p style={{ fontSize: 12, color: "var(--ink-2)", marginTop: 4 }}>{s.address}, {s.city}</p>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 11, color: "var(--amber-2)", borderTop: "1px solid var(--line)", paddingTop: 10, marginTop: "auto" }}>
                  <span>Licence: {s.licenseNumber}</span>
                  <b className="mono">{s.distanceKm} km away</b>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
