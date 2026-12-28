import qr from 'qrcode-generator'
import {routes,publicLink} from '../src/invitation.js'

// Generate only the three public QR patterns at build time. The game does
// not ship an encoder, contact an image server or include personal data.
export const codes=Object.fromEntries(Object.keys(routes).map(route=>{
  const code=qr(0,'Q')
  code.addData(publicLink(route))
  code.make()
  const lines=Array.from({length:code.getModuleCount()},(_,row)=>
    Array.from({length:code.getModuleCount()},(_,col)=>code.isDark(row,col)?'1':'0').join(''))
  return [route,lines]
}))
