import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Editor, { useMonaco } from "@monaco-editor/react";

function App() {
const [code, setCode] = useState('코드')

const repoOwner = "kimnaehyun";
const repoName = "test";
const branch = "master";
const filePath = "src/App.jsx";
const token = import.meta.env.VITE_GITHUB_TOKEN;

  const monaco = useMonaco();

  useEffect(() => {
    if (monaco) {
      monaco.editor.defineTheme("myTheme", {
        base: "vs-dark",
        inherit: true,
        rules: [
          { token: "comment", foreground: "ffa500", fontStyle: "italic" },
          { token: "keyword", foreground: "00ff00", fontStyle: "bold" },
        ],
        colors: {
          "editor.background": "#1e1e1e",
          "editorLineNumber.foreground": "#888888",
          "editorCursor.foreground": "#ffffff",
        },
      });
      monaco.editor.setTheme("myTheme");
    }
  }, [monaco]);

function base64ToUtf8(base64) {
  return decodeURIComponent(
    atob(base64)
      .split('')
      .map(c => '%' + c.charCodeAt(0).toString(16).padStart(2, '0'))
      .join('')
  );
}

async function checkBranch() {
  // 기존 파일 정보 가져오기
  const fileRes = await fetch(
    `https://api.github.com/repos/${repoOwner}/${repoName}/git/trees/${branch}?recursive=1`,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  console.log('브랜치 확인');
  
  const fileData = await fileRes.json();
  console.log(fileData);

}

async function checkFile() {
  // 기존 파일 정보 가져오기
  const fileRes = await fetch(
    `https://api.github.com/repos/${repoOwner}/${repoName}/contents/${filePath}?ref=${branch}`,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
  console.log('파일 확인');
  
  const fileData = await fileRes.json();
  const code = base64ToUtf8(fileData.content);
  console.log(fileData);
  
  console.log(code);
  setCode(code)
}


  return (
    <>

   <Editor
   width="1080px"
      height="400px"
      defaultLanguage="javascript"
      value={code}
      onChange={(value) => setCode(value)}
    />
      <input type="button" value="브랜치" onClick={() => {checkBranch()}} />
      <input type="button" value="파일" onClick={() => {checkFile()}} />
    </>
  )
}

export default App
