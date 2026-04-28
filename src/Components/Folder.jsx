import React, { useState } from "react";

let idCounter = 100;
const Folder = ({ node, setFileSystem, setSelectedNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  console.log(node);

  const handlSelect = () => {
    setSelectedNode(node);
    if (node.type === "folder") setIsOpen(!isOpen);
  };

  // Add node
  const addNode = (tree, parentId, newNode) => {
    if (tree.id === parentId && tree.type === "folder") {
      return { ...tree, children: [...(tree.children || []), newNode] };
    }
    return {
      ...tree,
      children: tree.children?.map((child) =>
        addNode(child, parentId, newNode),
      ),
    };
  };

  //Delete Node
  const deleteNode = (tree, id) => {
    if (!tree.children) return tree;

    return {
      ...tree,
      children: tree.children
        .filter((child) => child.id != id)
        .map((child) => deleteNode(child, id)),
    };
  };

  const renamaNode = (tree, id, newname) => {
    if (tree.id === id) return { ...tree, name: newname };

    return{
        ...tree,
        children:tree.children?.map((child)=>
            renamaNode(child,id,newname)
        )
    }
  };
  return (
    <div className="ml-4">
      <div onClick={handlSelect} className="flex cursor-pointer ml-2">
        {node.type === "folder" ? "📁" : "📄"} {node.name}
      </div>
      <div className="ml-6 mt-1">
        {node.type === "folder" && (
          <>
            <button
            className="bg-blue-500 px-2 rounded text-white"
              onClick={() => {
                const name = prompt("enter file name");
                if (!name) return;
                setFileSystem((prev) =>
                  addNode(prev, node.id, {
                    id: idCounter++,
                    name,
                    type: "file",
                    content: "",
                  }),
                );
              }}
            >
              +File
            </button>
          </>
        )}
      </div>
      <button
      className="bg-green-400 px-2 rounded text-white mt-2 mr-2"
        onClick={() => {
          const newname = prompt("enter new name");
          if (!newname) return;
          setFileSystem((prev) => renamaNode(prev, node.id, newname));
        }}
      >
        Rename
      </button>

      <button className="bg-red-500 px-2 rounded text-white"
        onClick={() => setFileSystem((prev) => deleteNode(prev, node.id))}
      >
        Delete
      </button>
      {isOpen &&
        node.children?.map((child) => (
          <Folder
            key={child.id}
            node={child}
            setSelectedNode={setSelectedNode}
            setFileSystem={setFileSystem}
          />
        ))}
    </div>
  );
};

export default Folder;
