
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <div style={{ 
      marginLeft: "20px",
      marginTop: "20px"
     }}>
      <Navbar />
      <h1 style={{ 
        fontSize: "80px",
        color: "#6581B8" }}>Homepage</h1>
      <p style={{ fontSize: "20px" }}>This is a small React page with a Greeting page and a Counter. Enjoy!</p>
    </div>
  );
}
