import React from "react";

const Content = ({ node }) => {
  if (!node) {
    return <div className="pl-2">Select a file</div>;
  }
  return (
    <div className="flex p-20 gap-2 flex-col">
      <h2>{node.name}</h2>
      {node.type === "file" ? (
        <p>{node.content}</p>
      ) : (
        <p>{node.children?.length || 0}</p>
      )}
    </div>
  );
};

export default Content;
