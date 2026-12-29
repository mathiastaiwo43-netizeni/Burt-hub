
export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#080808",
      color: "white",
      padding: "40px 20px",
      fontFamily: "Arial",
      textAlign: "center"
    }}>
      <h1 style={{
        fontSize: "55px",
        fontWeight: "900",
        letterSpacing: "8px"
      }}>
        BURT
      </h1>

      <p style={{color: "#888", letterSpacing: "4px"}}>
        MOVE DIFFERENT.
      </p>

      <h2>WELCOME TO BURT</h2>
      <p>Streetwear without limits.</p>

      <button style={{
        background: "white",
        color: "black",
        padding: "15px 35px",
        border: "none",
        fontWeight: "bold",
        marginTop: "25px"
      }}>
        EXPLORE BURT
      </button>
    </main>
  );
}
