import type { A_File, A_Folder, A_FileSystem } from './data'

class Api {
  constructor() { }
  
  async uploadFile(file: File) {
    const formData = new FormData()
    formData.append("file", file)
    
    const res = await fetch("http://192.168.1.112:8080/upload", {
      method: "POST",
      body: formData
    })

    if (!res.ok) {
      console.log("Upload failed")
    }

    const result = await res.text()
    console.log("Upload result:", result)
  }


  async readSDPath(readPath: string) {
    const res = await fetch("http://192.168.1.112:8080/sd", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: readPath, // 送る文字列
      }),
    })

    if (!res.ok) {
      console.log("res-error")
      return;
    }

    const folders: A_Folder[] = await res.json();
    console.log("受け取ったフォルダ:", folders);
    folders.forEach(itme => {
      console.log(itme)
    })
    return folders
  }

}

export default Api