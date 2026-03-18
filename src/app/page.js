'use client'
import { useState } from 'react'
import Image from "next/image";
import styles from "./page.module.css";
import { QR } from '@/app/qr'

export default function Home() {
  const [cellSize, setCellSize] = useState(10)
  const [space, setSpace] = useState(2)
  const [content, setContent] = useState("dummy text")

  const [qrData, setQrData] = useState({
    content: 'dummy text',
    cellSize: 10,
    space: 2
  })
  return (
    <div className={styles.page}>
            <main>
{/*
      <main className={styles.main}>
        */}
   
      <Image
          className={styles.logo}
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className={styles.intro}>
          <h1>To get started, edit the page.js file.</h1>
          <p>
            Looking for a starting point or more instructions? Head over to{" "}
            <a
              href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
            >
              Templates
            </a>{" "}
            or the{" "}
            <a
              href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              target="_blank"
              rel="noopener noreferrer"
            >
              Learning
            </a>{" "}
            center.
          </p>
        </div>
        <div>
          <label>Content</label>
          <input value={content} onChange={(event) => setContent(event.target.value)}/>
        </div>
        <div>
          <label>Cell Size</label>
          <input value={cellSize} onChange={(event) => setCellSize(event.target.value)}/>
        </div>
        <div>
          <label>Space between cells</label>
          <input value={space} onChange={(event) => setSpace(event.target.value)}/>
        </div>
        <div>
          <button onClick={() => setQrData({content, cellSize, space})}> Generar </button>
        </div>
        {/*
        <div style={{ height: "auto",
          margin: "0 auto",
          maxWidth: 400,
          width: "100%" }}>
          <QRCode
          size={256}
          style={{ height: "auto", maxWidth: "100%", width: "100%" }}
          value={"holanda que talca"}
          viewBox={`0 0 256 256`}
          />
        </div>
        */}
        <QR qrData={qrData}/>
        <div className={styles.ctas}>
          <a
            className={styles.primary}
            href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className={styles.logo}
              src="/vercel.svg"
              alt="Vercel logomark"
              width={16}
              height={16}
            />
            Deploy Now
          </a>
          <a
            className={styles.secondary}
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>
        </div>
      </main>
    </div>
  );
}
