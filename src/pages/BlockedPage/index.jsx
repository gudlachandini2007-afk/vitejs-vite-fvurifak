import "./index.css";

function BlockedPage({ site, onGoBack }) {
  return (
    <div className="blocked">
      <h1>🚫 Blocked</h1>
      <p>{site} limit reached</p>
      <button onClick={onGoBack}>Go Back</button>
    </div>
  );
}

export default BlockedPage;