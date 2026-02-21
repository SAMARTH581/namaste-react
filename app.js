const heading = React.createElement("div", { id: "parent" }, [
  React.createElement("h1", { id: "child" }, "Iam a h1 heading"),
  React.createElement("h2", {}, "I am a h2 heading"),
]);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);
