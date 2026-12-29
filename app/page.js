
"use client";

import { 
"use client";

import { useState } from "react";

export default function Home() {
  const [admin, setAdmin] = useState(false);
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("T-Shirts");
  const [image, setImage] = useState("");

  function addProduct() {
    if (!name.trim() || !price || !image) {
      alert("Enter product name, price and picture.");
      return;
    }

    setProducts([
      ...products,
      {
        id: Date.now(),
        name,
        price,
        category,
        image
      }
    ]);

    setName("");
    setPrice("");
    setImage("");
    alert("Product added!");
  }

  function selectImage(e) {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image.");
      return;
    }

    if (file.size > 3 * 1024 * 1024) {
      alert("Please choose an image smaller than 3MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => setImage(reader.result);
    reader.readAsDataURL(file);
  }

  return (
    <main style={{
      background: "#080808",
      color: "white",
      minHeight: "100vh",
      padding: "25px",
      fontFamily: "Arial"
    }}>

      <header style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <h1 style={{letterSpacing: 5}}>BURT.</h1>

        <button onClick={() => setAdmin(!admin)}
          style={buttonStyle}>
          {admin ? "STORE" : "ADMIN"}
        </button>
      </header>

      {admin ? (
        <section>
          <h1>BURT ADMIN</h1>
          <p style={{color:"#aaa"}}>Manage your collection.</p>

          <input
            style={inputStyle}
            placeholder="Product name"
            value={name}
            onChange={e => setName(e.target.value)}
          />

          <input
            style={inputStyle}
            placeholder="Price in Naira"
            type="number"
            value={price}
            onChange={e => setPrice(e.target.value)}
          />

          <select
            style={inputStyle}
            value={category}
            onChange={e => setCategory(e.target.value)}
          >
            <option>T-Shirts</option>
            <option>Caps</option>
            <option>Hoodies</option>
          </select>

          <h3>Product picture</h3>

          <input
            type="file"
            accept="image/*"
            onChange={selectImage}
            style={{marginBottom:20}}
          />

          {image && (
            <div>
              <img
                src={image}
                alt="Product preview"
                style={{
                  width:"180px",
                  height:"180px",
                  objectFit:"cover",
                  border:"1px solid #555"
                }}
              />
              <p>Picture selected ✓</p>
            </div>
          )}

          <button onClick={addProduct} style={buttonStyle}>
            ADD PRODUCT
          </button>

          <h2>Products: {products.length}</h2>

          {products.map(p => (
            <div key={p.id} style={productStyle}>
              <img
                src={p.image}
                alt={p.name}
                style={productImageStyle}
              />
              <h3>{p.name}</h3>
              <p>{p.category}</p>
              <strong>₦{p.price}</strong>
              <br/><br/>
              <button
                onClick={() => setProducts(
                  products.filter(item => item.id !== p.id)
                )}
                style={buttonStyle}>
                DELETE
              </button>
            </div>
          ))}
        </section>
      ) : (
        <section style={{textAlign:"center",paddingTop:70}}>
          <p style={{letterSpacing:5,color:"#888"}}>
            MOVE DIFFERENT.
          </p>

          <h1 style={{fontSize:65,letterSpacing:8}}>BURT</h1>
          <h2>NEW STREETWEAR</h2>
          <p>Express yourself. Move differently.</p>

          <h2 style={{marginTop:60}}>OUR COLLECTION</h2>

          <div style={{
            display:"grid",
            gridTemplateColumns:"repeat(2, minmax(0, 1fr))",
            gap:15
          }}>
            {products.map(p => (
              <div key={p.id} style={productStyle}>
                <img
                  src={p.image}
                  alt={p.name}
                  style={{
                    width:"100%",
                    aspectRatio:"1 / 1",
                    objectFit:"cover"
                  }}
                />
                <h3>{p.name}</h3>
                <p>{p.category}</p>
                <strong>₦{p.price}</strong>
              </div>
            ))}
          </div>

          {products.length === 0 && (
            <p>NEW DROPS COMING SOON.</p>
          )}
        </section>
      )}
    </main>
  );
}

const buttonStyle = {
  background:"white",
  color:"black",
  padding:"13px 20px",
  border:"none",
  fontWeight:"bold",
  cursor:"pointer",
  marginTop:15
};

const inputStyle = {
  display:"block",
  width:"100%",
  padding:14,
  marginBottom:15,
  background:"#171717",
  color:"white",
  border:"1px solid #444",
  borderRadius:4
};

const productStyle = {
  border:"1px solid #333",
  padding:12,
  marginTop:20,
  textAlign:"left"
};

const productImageStyle = {
  width:130,
  height:130,
  objectFit:"cover"
};
