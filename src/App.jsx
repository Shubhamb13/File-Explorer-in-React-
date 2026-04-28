import { useState } from "react";
import "./App.css";
import FileExplorer from "./Components/FileExplorer";
import data from "../public/Data/data";
import Content from "./Components/Content";

function App() {
  const [fileSystem, setFileSystem] = useState(data);
  const [selectedNode, setSelectedNode] = useState(null);
  // console.log(fileSystem);

  return (
    <>
      <div className="flex bg-gray-400">
        <div className="bg-amber-100 p-4 border-r">
          <FileExplorer
            data={fileSystem}
            setFileSystem={setFileSystem}
            setSelectedNode={setSelectedNode}
          />
        </div>
        <div className="flex">
          <Content node={selectedNode} />
        </div>
      </div>
    </>
  );
}

export default App;
