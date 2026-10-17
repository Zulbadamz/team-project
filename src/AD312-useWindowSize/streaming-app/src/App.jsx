
import Navbar from "./components/Navbar";
import useWindowSize from "./hooks/useWindowSize";

function App() {
  const { width } = useWindowSize();

  return (
    <div>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <h1>Streaming App</h1>

        <p>Screen width: {width}px</p>

        {width < 768 ? (
          <h2>📱 Mobile Layout</h2>
        ) : (
          <h2>💻 Desktop Layout</h2>
        )}
      </div>
    </div>
  );
}

export default App;

