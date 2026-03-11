const parent = React.createElement(
  "div",
  { id: "parent" },
  React.createElement(
    "div",
    { id: "child" },
    [React.createElement("h1", { id: "heading" }, "Hello World"),
    React.createElement("h2", {}, "Hello World h2 tag"),
    React.createElement("p", {}, "Hello World p tag")
    ]
  ),
);

console.log(parent);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
