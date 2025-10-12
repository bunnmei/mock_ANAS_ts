export interface A_File {
  type: 'file';
  absolutePath: string;
  name: string;
}

export interface A_Folder { 
  type: 'folder';
  absolutePath: string;
  name: string;
  open: boolean;
  children?: (A_Folder | A_File)[];
}

export type A_FileSystem = A_Folder[];

