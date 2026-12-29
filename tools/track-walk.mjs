import {trackTrip} from '../src/track-walk.js'
import {walkTest} from './guided-walk.mjs'

await walkTest({id:'track',goal:'fire-station',point:'track1',search:'南操',length:449.04,end:trackTrip({}).target,
  views:[
    [4,'road','战邮路'],[35.45,'panel','战邮路'],[42.6,'stairs','南操北台阶'],
    [50.4,'tennis','南区网球场'],[59.7,'fitness','南区网球场'],[70.7,'volley','南区排球场'],
    [83.7,'roof','南操东看台'],[98.7,'straight','南区运动场'],[110.1,'flag','南区运动场'],
    [121.3,'drinks','南操 · 补给点'],[132,'bench','南操东看台'],[144,'steps','南操东侧步道'],
    [153.5,'numbers','南区运动场'],[171.4,'bend','南区运动场'],[179.4,'drain','南区运动场'],
    [204.2,'trees','南操西南角'],[218,'finish','微型消防站']
  ]})
