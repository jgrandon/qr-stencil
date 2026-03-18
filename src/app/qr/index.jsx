'use client'
import { useState ,useEffect } from 'react'
import QRCode from "qrcode";
import styles from "@/app/qr/qr.module.css"
export const QR = ({qrData}) => {
    const {content,cellSize,space} = qrData
    //const [qr, setQr] = useState([])
    const rawQR = QRCode.create(content ?? '',{ version: 2 })
    const qr = Array.from(rawQR.modules.data)
/*
    useEffect(()=>{
        if (qr.length==0) {
            console.log('rawQR', rawQR)
            const qrMatrix = chunkArray( rawQR.modules.data, 25 )
            //setQr(qrMatrix)
            setQr(Array.from(rawQR.modules.data))
        }
    }, [qr, text])
*/
    console.log('qr', qr)
    
    return (
    <div className={styles.container}>
        <SVG
        qr={qr}
        cellSize={cellSize}
        space={space}/>
    </div>
    )
}
const SVG = ({qr, cellSize, space}) => {
    return <svg 
    className={styles.qrcode}
    viewBox="0 0 200 200"
    preserveAspectRatio='xMInYMin'
    xmlns="http://www.w3.org/2000/svg">
        {
            qr.map((value, index) => {
                const x = index%25
                const y = Math.floor(index/25)
                //TODO:: flip the comparrison so we 
                // "clear out" the cell for 1 instead of 0 
                return value ? <rect
                    key={`qr-${x}-${y}`}
                    x={(x*cellSize)+(space*x)}
                    y={(y*cellSize)+(space*y)}
                    width={cellSize}
                    height={cellSize}
                    fill={value ? 'black' : 'white'}
                /> : null
            })
        }
        <Grid qr={qr} space={space} cellSize={cellSize}/>
    </svg>
}

const Grid = ({value, index, cellSize, space}) => {
    // 30 vertical bars
    const horizontalBard = (new Array(30)).map((foe, index) => {
        return <rect 
            key={`qr-${x}-${y}`}
            x={(x*cellSize)+(space*x)}
            y={(y*cellSize)+(space*y)}
            width={space}
            height={space}
            fill="yellow"
        />
    })
    // 30 horizontal bars
    return null
}

function chunkArray(arr, n) {
  const chunkedArr = [];
  for (let i = 0; i < arr.length; i += n) {
    // slice(start, end) extracts elements from start up to (but not including) end
    const chunk = arr.slice(i, i + n);
    chunkedArr.push(chunk);
  }
  return chunkedArr;
}