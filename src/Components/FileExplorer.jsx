import Folder from "./Folder";

const FileExplorer = ({ data, setFileSystem, setSelectedNode }) => {
  return (
    <div className="">
      <Folder
        node={data}
        setSelectedNode={setSelectedNode}
        setFileSystem={setFileSystem}
      />
    </div>
  );
};

export default FileExplorer;
