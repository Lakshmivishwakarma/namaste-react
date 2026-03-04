const heading = React.createElement("div", { id: "parent" }, [
  React.createElement("h1", { id: "heading" }, "hello world from parent"),
  React.createElement("h2", { id: "heading" }, "hello world from react"),
]);
console.log(heading);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);
