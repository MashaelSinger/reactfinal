
import img1 from "../assets/1st.jpg";
import img2 from "../assets/2nd.jpg";
import img3 from "../assets/3rd.jpg";
function Home() {
  return (
    <div style={{ padding: '20px' }}>
      <h1 style={{ fontSize: '3rem', color: '#d63384', margin: '0', fontFamily: 'serif' }}>
        Welcome to 3 SIS
      </h1>
      
      <p style={{ fontSize: '1.2rem', color: '#555', fontStyle: 'italic', marginTop: '10px' }}>
        Its always where you can create your favourite pjama
      </p>
      <div style={{
  display: "flex",
  gap: "10px",
  justifyContent: "center"
}}>
  <img src={img1} alt="1" style={{ width: "30%" }} />
  <img src={img2} alt="2" style={{ width: "30%" }} />
  <img src={img3} alt="3" style={{ width: "30%" }} />
</div>

    </div>
  );
}

export default Home;