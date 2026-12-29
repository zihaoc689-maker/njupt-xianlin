import {groveTrip} from '../src/grove-walk.js'
import {walkTest} from './guided-walk.mjs'

await walkTest({id:'grove',goal:'computer-south',point:'grove',search:'林间小路',length:457.642,end:groveTrip({}).target,
  views:[
    [3.4,'start','学生事务服务中心'],[46.1,'hydrant','林间小路'],[56.1,'bend','林间小路'],
    [79.4,'evergreen','林间小路'],[107.8,'stair','文科楼东侧广场'],[131.9,'police','仙林大学城中心警务室'],
    [154.7,'bridge','计算机学科楼南侧'],[167.7,'vines','学科楼花架'],[193.7,'crossing','计算机学科楼南侧'],
    [203,'finish','计算机学科楼南侧']
  ]})
