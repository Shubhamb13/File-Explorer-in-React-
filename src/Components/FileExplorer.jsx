import React from 'react'
import Folder from './Folder';

const FileExplorer = ({data,setFileSystem,setSelectedNode}) => {
    // console.log(data);
  return (
    <div className=''>
        <Folder
        node={data}
        setSelectedNode={setSelectedNode}
        setFileSystem={setFileSystem}
        />

    </div>
  )
}

export default FileExplorer
