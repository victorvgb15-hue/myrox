/* global window */
// Mount the MyRox app.
(function () {
  const React = window.React;
  const ReactDOM = window.ReactDOM;
  const MX = window.MX;

  function App() {
    return <MX.AppShell />;
  }

  const root = ReactDOM.createRoot(document.getElementById("root"));
  root.render(<App />);
})();
