import './App.css'
function App() {

  return (

    <>
    <section style={{
      textAlign:"center"
    }}>
      <header style={{
        display:"flex",justifyContent:"space-between",padding:"20px"
      }}>
     <img height={20} width={100} src="https://zerodha.com/static/images/logo.svg" alt="logo" />
     <nav style={{
      display:"flex",
      gap:"20px",
     }}>
      <a href="">Signup</a>
      <a href="">About</a>
      <a href="">Pricing</a>
      <a href="">Products</a>
      <a href="">Support</a>
     </nav>
    
    </header>

    <img src="https://zerodha.com/static/images/landing.svg" alt=" "/>

    <h2>Invest in everything</h2>

    <p>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>

    <button id='btn'>Signup</button>
    </section>
    
    </>
  )
}

export default App