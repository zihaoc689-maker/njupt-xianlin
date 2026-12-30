import {M} from './mesh.js'

// A single 120-way fragment shader makes some desktop drivers spend
// tens of seconds compiling combinations that never occur in one draw.
// Keep the same geometry, UVs and lighting code. Bin only the fixed
// tiles by finish. Each repeated model still takes one instanced draw.
const building=0,reflective=1,street=2,stone=3,detail=4
// Repeated metalwork, window frames, trees and vehicles cover most of the
// triangles on a typical walk. Keep their short material lists separate
// from infrequent finishes such as lettering, murals and interior glass.
const fittings=new Set([M.simple,M.matte,M.metal,M.panel,M.soffit,M.canvas,M.wood,M.wire,M.fan])
const planting=new Set([M.simple,M.matte,M.bark,M.limewash,M.crown,M.hedge,M.vine,M.shoot,M.leaflet,M.planeBark,M.poplar])
const vehicles=new Set([...fittings,M.sign,M.light,M.ice,M.paint,M.windshield,M.clearcoat,M.busGlass])
export const groupFor=new Uint8Array(256)
function assign(group,...ids){
  for(const id of ids)groupFor[id]=group
}
assign(reflective,M.studyGlass,M.window,M.glass,M.pane,M.curtain,M.screen,M.lakeGlass,
  M.windshield,M.paint,M.clearcoat,M.busGlass,M.curtainedGlass,M.frostLite,M.signal)
assign(street,M.asphalt,M.stripe,M.wornPaint,M.grass,M.curb,M.gutter,M.drain,
  M.avenue,M.field,M.track,M.resinWalk,M.promenade,M.terraceGrass,M.libraryCourt,
  M.sportTile,M.oldTrack,M.laneWhite,M.trackVerge,M.sand,M.trailStone,M.meadowStone,M.winterSward)
assign(stone,M.paving,M.hatch,M.path,M.forecourt,M.plazaStone,M.westPaving,M.herringbone,
  M.frostStone,M.cutStone,M.oldSteps,M.groveWalk,M.courtBrick,M.sportBrick,M.roadSlab,M.grassGrid,M.gateSquare,M.arcadeStone,
  M.hallFloor,M.schoolCourt,M.schoolDeck,M.gymStone,M.footworn,M.greenChecks,M.polishedGranite,M.marble,M.blueGranite,M.limestone,M.bank,M.trackBank)
assign(detail,M.foliage,M.crown,M.willow,M.shoot,M.floret,M.vine,M.leaflet,M.bark,M.blade,
  M.limewash,M.planeBark,M.hedge,M.poplar,M.trellis,M.wing,M.glassBrick,M.portico,M.verdigris,
  M.acoustic,M.bronze,M.slopeMesh,M.cobalt,M.mural,M.ceramic,M.litSign,M.lightBox,M.campusName,
  M.firstSign,M.louvre,M.stripCurtain,M.barber,M.awningMirror,M.paddedDoor,M.quilt,M.lantern)

// Repeated models often have several finishes (bicycle, shop sign,
// vehicle). Put the whole object in one family, then include every
// case its vertices actually use in that family's program.
export function sceneGroups(scene,base){
  const sets=Array.from({length:8},()=>({modes:new Set(),meshes:[]}))
  const byGeometry=new Map()
  scene.traverse(obj=>{
    if(obj.material!==base)return
    const geo=obj.geometry
    if(!byGeometry.has(geo)){
      const ids=new Set(geo.attributes.styleId.array)
      const styles=[...ids]
      const groups=new Set(styles.map(k=>groupFor[k]))
      const i=styles.every(k=>fittings.has(k))?5:
        styles.every(k=>planting.has(k))?6:
        groups.has(reflective)&&styles.every(k=>vehicles.has(k))?7:
        groups.size===1?groups.values().next().value:
        groups.has(reflective)?reflective:groups.has(detail)?detail:building
      for(const k of ids)sets[i].modes.add(k)
      byGeometry.set(geo,i)
    }
    sets[byGeometry.get(geo)].meshes.push(obj)
  })
  return sets
}

// A fall-through chain (e.g. window, curtain, glass) is one case.
// Leave control flow inside the case, including loop breaks, untouched.
export function surfaceSubset(source,modes){
  return source.replace(/^  (?:case \d+: )+\{[^]*?^    break;\s*?^  \}/gm,block=>{
    const labels=block.slice(0,block.indexOf('{')).match(/\d+/g)
    return labels.some(k=>modes.has(Number(k)))?block:''
  })
}
