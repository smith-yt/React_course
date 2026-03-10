// const heading = React.createElement(
//     "h1",
//     { id: "head" },
//     "hello world!"
// );



const parent = React.createElement(
    "div",
    { id: "parent" },
    [
        React.createElement(
            "div",
            { id: "child1" },
            [
                React.createElement("h1", {}, "I am child 1"),
                React.createElement("h2", {}, "I am child 1")
            ]
        ),

        React.createElement(
            "div",
            { id: "child2" },
            [
                React.createElement("h1", {}, "I am child 2"),
                React.createElement("h2", {}, "I am child 2")
            ]
        )
    ]
);

console.log(parent);

const root = ReactDOM.createRoot(document.querySelector(".root"));
root.render(parent);

// console.log(heading);
// const root = ReactDOM.createRoot(document.querySelector(".root"));
// root.render(heading);