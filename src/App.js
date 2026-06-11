import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";

const firstName = "Lawrence";

function App() {
  return (
    <div className="app-wrapper">
      {/* ── Product Card ── */}
      <div className="product-card">
        <div className="card-img-top-wrapper">
          <Image />
        </div>
        <div className="card-body">
          <span className="badge-new">New Release</span>
          <Name />
          <Price />
          <Description />
          <button className="btn-add-to-cart">Add to Cart</button>
        </div>
      </div>

      {/* ── Greeting Section ── */}
      <div className="greeting-section">
        {firstName ? (
          <>
            <p className="greeting-text">
              Hello, <span>{firstName}!</span> 👋
            </p>
            <img
              className="greeting-avatar"
              src="https://api.dicebear.com/7.x/adventurer/svg?seed=Lawrence&backgroundColor=b6e3f4"
              alt="avatar"
            />
          </>
        ) : (
          <p className="greeting-text">Hello, there!</p>
        )}
      </div>
    </div>
  );
}

export default App;
