import {E} from '../src/east-plan.js'
import {walkTest} from './guided-walk.mjs'

await walkTest({id:'east',goal:'post',point:'east',search:'学鼎路',length:183.646,end:E(10.438,-35.835),
  views:[
    [2.7,'lockers','东门取餐柜'],[17.5,'return','东门外'],[24.55,'reader','东门 · 人行自行车通道'],
    [37.2,'gallery','战邮路'],[50.2,'road','战邮路'],[68.7,'post','南邮仙林邮局'],
    [84.3,'awnings','快递服务中心'],[94,'finish','快递服务中心']
  ]})
