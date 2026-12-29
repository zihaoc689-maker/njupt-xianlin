import {Batch} from './mesh.js'
import {groupFor} from './surface-batches.js'
import {Site} from './site.js'
import {layRoads} from './roads.js'
import {buildSouth,hangFlags} from './south.js'
import {library,classes} from './central.js'
import {dormitories,dining} from './living.js'
import {sports} from './sport.js'
import {woodsDrive,woodsTrees} from './woods-drive.js'
import {woodsYard} from './woods-yard.js'
import {heCourt,heTrees} from './he-court.js'
import {standDrive} from './stand-drive.js'
import {activity,sciences} from './north.js'
import {campusWall} from './wall.js'
import {transport} from './transport.js'
import {streetProps} from './street.js'
import {avenue} from './avenue.js'
import {deckDetails} from './shoreline.js'
import {westRacks} from './teaching-west.js'
import {automationCourt} from './automation-court.js'
import {labGarden} from './lab-garden.js'
import {kCourt} from './k-court.js'
import {opticDrive} from './optic-drive.js'
import {peachGarden} from './peach-garden.js'
import {westGrove} from './west-grove.js'
import {westTraffic} from './west-route.js'
import {southTraffic} from './road-marks.js'
import {trackLitter} from './track-exit.js'
import {routeGrove} from './route-grove.js'
import {bikePads,rackFleet} from './route-parking.js'
import {activityGrove} from './activity-grove.js'
import {undergrowth} from './grove-understory.js'
import {groveStreet} from './grove-street.js'
import {trellis} from './grove-trellis.js'
import {groveCourt} from './grove-court.js'
import {grovePlanting} from './grove-planting.js'
import {serviceTrees} from './service-garden.js'
import {taoGrove} from './tao-grove.js'
import {serviceYard} from './tao-service.js'
import {juCrossings} from './route-court.js'
import {museumShore} from './museum-shore.js'
import {axisBays} from './axis-bays.js'
import {terraceTrees} from './hill-steps.js'
import {teachingStreet,westWalk} from './west-walk.js'
import {lawnCourt,lawnRows} from './quad-cycles.js'
import {libraryStreet} from './library-street.js'
import {archiveRoad,archiveTrees} from './archive-road.js'
import {roadSigns} from './route-signs.js'


export function layout(){
  const site=new Site(),b=new Batch()
  // Keep the large fixed structures in smaller cells than the terrain.
  // Most facade detail behind the camera can then skip both render passes.
  b.zone=62
  b.walls=[]
  b.groupFor=groupFor
  const ctx={site,b,trees:[],beds:[],benches:[],bikes:[],signposts:[],flags:[],fountains:[],seats:[],lots:[],flowers:[],racks:[],service:[]}
  ctx.clear=new Batch(b.atlas)
  layRoads(site)
  buildSouth(ctx)
  classes(ctx)
  library(ctx)
  lawnCourt(ctx)
  westWalk(site)
  dormitories(ctx)
  dining(ctx)
  sports(ctx)
  sciences(ctx)
  bikePads(site)
  juCrossings(ctx)
  serviceYard(ctx)
  heCourt(ctx)
  woodsYard(ctx)
  woodsDrive(ctx)
  archiveRoad(ctx)
  activity(ctx)
  hangFlags(ctx)
  southTraffic(ctx)
  westTraffic(ctx)
  westRacks(ctx)
  transport(ctx)
  streetProps(ctx)
  avenue(ctx)
  deckDetails(ctx)
  roadSigns(ctx)
  routeGrove(ctx)
  trackLitter(ctx)
  heTrees(ctx)
  woodsTrees(ctx)
  standDrive(ctx)
  kCourt(ctx)
  labGarden(ctx)
  opticDrive(ctx)
  automationCourt(ctx)
  peachGarden(ctx)
  westGrove(ctx)
  archiveTrees(ctx)
  libraryStreet(ctx)
  lawnRows(ctx)
  axisBays(ctx)
  teachingStreet(ctx)
  terraceTrees(ctx)
  museumShore(ctx)
  activityGrove(ctx)
  serviceTrees(ctx)
  grovePlanting(ctx)
  groveCourt(ctx)
  trellis(ctx)
  groveStreet(ctx)
  undergrowth(ctx)
  taoGrove(ctx)
  rackFleet(ctx)
  campusWall(ctx)
  return ctx
}


