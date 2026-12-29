
"use client";

import { useState } from "react";

export default function Home() {
  const [admin, setAdmin] = useState(false);
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("T-Shirts");

  return (
    <main style={{
      background: "#080808",
      color: "white",
      minHeight: "100vh",
      padding: "25px",
      fontFamily: "Arial"
    }}>
      <header style={{display:"flex",justifyContent:"space-between"}}>
        <h1 style={{letterSpacing:5}}>BURT.</h1>
        <button onClick={() => setAdmin(!admin)}>
          {admin ? "STORE" : "ADMIN"}
        </button>
      </header>

      {admin ? (
        <section>
          <h1>BURT ADMIN</h1>
          <p>Manage your products</p>

          <input
            placeholder="Product name"
            value={name}
            onChange={e => setName(e.target.value)}
          />

          <br/><br/>

          <input
            placeholder="Price in Naira"
            type="number"
            value={price}
            onChange={e => setPrice(e.target.value)}
          />

          <br/><br/>

          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
          >
            <option>T-Shirts</option>
            <option>Caps</option>
            <option>Hoodies</option>
          </select>

          <br/><br/>

          <button onClick={() => {
            if (!name || !price) return;
            setProducts([...products, {
              name, price, category
            }]);
            setName("");
            setPrice("");
          }}>
            ADD PRODUCT
          </button>

          <h2>Products: {products.length}</h2>

          {products.map((p, i) => (
            <p key={i}>
              {p.name} — ₦{p.price}
              <button onClick={() =>
                setProducts(products.filter((_, n) => n !== i))
              }> DELETE </button>
            </p>
          ))}
        </section>
      ) : (
        <section style={{textAlign:"center",paddingTop:70}}>
          <p style={{letterSpacing:5,color:"#888"}}>
            MOVE DIFFERENT.
          </p>
          <h1 style={{fontSize:55}}>BURT</h1>
          <h2>NEW STREETWEAR</h2>
          <p>Express yourself. Move differently.</p>

          <h2 style={{marginTop:60}}>OUR COLLECTION</h2>

          {products.map((p,i) => (
            <div key={i} style={{
              border:"1px solid #333",
              padding:20,
              margin:15
            }}>
              <h3>{p.name}</h3>
              <p>{p.category}</p>
              <strong>₦{p.price}</strong>
            </div>
          ))}

          {products.length === 0 &&
            <p>NEW DROPS COMING SOON.</p>
          }
        </section>
      )}
    </main>
  );
}
