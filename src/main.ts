import './style.css'
// import typescriptLogo from './typescript.svg'
// import viteLogo from '/vite.svg'
// import { setupCounter } from './counter.ts'

import type { A_File, A_Folder, A_FileSystem } from './data'

import Api from './api'

const arrowIcon = `
<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M504-480 320-664l56-56 240 240-240 240-56-56 184-184Z"/></svg>
`
const fileIcon = `
<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M240-80q-33 0-56.5-23.5T160-160v-640q0-33 23.5-56.5T240-880h320l240 240v480q0 33-23.5 56.5T720-80H240Zm280-520v-200H240v640h480v-440H520ZM240-800v200-200 640-640Z"/></svg>
`

const folderIcon = `
<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M160-160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h240l80 80h320q33 0 56.5 23.5T880-640v400q0 33-23.5 56.5T800-160H160Zm0-80h640v-400H447l-80-80H160v480Zm0 0v-480 480Z"/></svg>

`


type DOMArray = HTMLElement[]; 

const fileSystem: A_FileSystem = [
  {
    type: 'folder',
    absolutePath: '/src',
    name: 'src',
    open: false,
    children: [
      {
        type: 'file',
        absolutePath: '/src/main.ts',
        name: 'main.ts'
      },
      {
        type: 'folder',
        absolutePath: '/src/components',
        name: 'components',
        open: false,
        children: [
          {
            type: 'file',
            absolutePath: '/src/components/Button.tsx',
            name: 'Button.tsx'
          },
          {
            type: 'folder',
            absolutePath: '/src/components',
            name: 'components',
            open: false,
            children: [
              {
                type: 'file',
                absolutePath: '/src/components/Button.tsx',
                name: 'Button.tsx'
              },
              
            ]
          }
        ]
      }
    ]
  },
  {
    type: 'folder',
    absolutePath: '/public',
    name: 'public',
    open: false,
    children: [
      {
        type: 'file',
        absolutePath: '/public/index.html',
        name: 'index.html'
      }
    ]
  }
];       

const app = document.querySelector<HTMLDivElement>('#app')!
const side = document.getElementById('side')!;

const inputFile = document.querySelector<HTMLInputElement>('#file-input')!;
const uploadBtn = document.getElementById('upload-btn')!;

const api = new Api()

inputFile.addEventListener("change", (e) => {
  const input = e.target as HTMLInputElement
  if (input.files && input.files.length > 0) {
    console.log("fileが選択されています。")
  }
})

uploadBtn.onclick = () => {
  const input = inputFile
  if (input.files && input.files.length > 0) {
    api.uploadFile(input.files[0])
  }
}

let data: (A_Folder[] | undefined)
document.addEventListener('DOMContentLoaded', async () => {
  console.log("dataLoaded")
  data = await api.readSDPath("/")
  if (data != undefined) {
    console.log("receved data")
    console.log(data)
      data.forEach(item => {
      const panel = createPanel(item);
      side.appendChild(panel);
    });
  } else {
    console.log("fetch error")
  }
})


function createPanel(item: A_Folder | A_File): HTMLDivElement {

  const topPanel = document.createElement("div");
  topPanel.className = "top-panel";

  
  const childBox = document.createElement("div")
  childBox.className = "child-box"
  
  
  const panel = document.createElement('div');
  panel.className = `panel ${item.type}-panel`;

  topPanel.appendChild(panel)
  topPanel.appendChild(childBox)
  
  if (item.type === 'folder') {
    const openArrow = document.createElement('div');
    openArrow.className = 'open-folder-icon';
    openArrow.innerHTML = arrowIcon;
    openArrow.onclick = () => {
      if (item.open) {
        item.open = false;
        (openArrow.children[0] as SVGElement).style.transform = 'rotate(0deg)';
        childBox.innerHTML = '';
      } else {
        item.open = true;
        // const leftPad = padCalc(item.absolutePath);
        (openArrow.children[0] as SVGElement).style.transform = 'rotate(90deg)';
        (async function () {
          let inFolder = await api.readSDPath(item.absolutePath);
          if (inFolder != undefined) {

            inFolder.sort((a, b) => {
            if (a.type === 'folder') {
              return -1; // a（folder）をb（file）より前に
            }
            if (b.type === 'folder') {
              return 1;  // a（file）をb（folder）より後に
            }
            // typeが同じ場合（folder同士、またはfile同士）は、名前などでさらに並び替えを行うか、0を返す
            return a.name.localeCompare(b.name); // 例: 同じtypeの場合は名前で昇順に並び替え
          });

            inFolder.forEach(item => {
              const childPanel = createPanel(item);
              childBox.style.paddingLeft = '8px'
              childBox.appendChild(childPanel)
            });
          }
        }());
      };
    }

    

    panel.appendChild(openArrow);
  }

  const typeIcon = document.createElement('div');
  typeIcon.className = `${item.type}-icon type-icon`;
  typeIcon.innerHTML = item.type === 'folder' ? folderIcon : fileIcon;
  panel.appendChild(typeIcon);

  const name = document.createElement('div');
  name.className = 'name';
  name.textContent = item.name;
  panel.appendChild(name);
  return topPanel;
}

// function padCalc(pathStr: string): string {
//   const count: number = pathStr.split("/").length - 1;
//   return `${count * 8}px`
// }
// document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
//   <div>
//     <a href="https://vite.dev" target="_blank">
//       <img src="${viteLogo}" class="logo" alt="Vite logo" />
//     </a>
//     <a href="https://www.typescriptlang.org/" target="_blank">
//       <img src="${typescriptLogo}" class="logo vanilla" alt="TypeScript logo" />
//     </a>
//     <h1>Vite + TypeScript</h1>
//     <div class="card">
//       <button id="counter" type="button"></button>
//     </div>
//     <p class="read-the-docs">
//       Click on the Vite and TypeScript logos to learn more
//     </p>
//   </div>
// `

// setupCounter(document.querySelector<HTMLButtonElement>('#counter')!)
