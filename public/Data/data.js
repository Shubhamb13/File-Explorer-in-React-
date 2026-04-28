const data = {
  id: 1,
  name: "root",
  type: "folder",
  children: [
    {
      id: 2,
      name: "root",
      type: "folder",
      children: [
        {
          id: 3,
          name: "App.js",
          type: "file",
          content: "console.log('From app.js)",
        },
      ],
    },
    { id: 4, name: "package.json", type: "file", content: "Hello Inside package.json" },
  ],
};
export default data;
