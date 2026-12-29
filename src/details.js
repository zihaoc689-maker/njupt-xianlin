// Catalogue of reusable foreground models. A nearby district can have thousands
// of window bays, but each type uploads its geometry only once.
import {Batch,Instances,shadowPrefix} from './mesh.js'
import {frame} from './math.js'

export function place(ctx,name,f,y,build,range=86,sx=1,sy=1,sz=1,cast=true,tint=null){
  const catalogue=ctx.catalogue??=new Map()
  let model=catalogue.get(name)
  if(!model){
    const b=new Batch(ctx.b.atlas,true)
    build(b,frame(0,0))
    const cell=range<=48?43:range<=86?62:96
    model=new Instances(b.bake(),null,range,cell,cast)
    catalogue.set(name,model)
  }
  model.add(f.x,y,f.z,f.a,sx,sy,sz,tint)
  return model
}

// A second index/vertex buffer uses the same instance transforms, sphere,
// shadow material and draw call. Both variants are built once per design.
export function distant(model,range,builder){
  if(model.lod)return
  const b=new Batch(null,true)
  builder(b,frame(0,0))
  const full=model.geometry,coarse=b.bake()
  full.boundingSphere.union(coarse.boundingSphere)
  model.lod={full,coarse,range}
}

export function furnish(ctx,scene,material,parts){
  for(const [name,model] of ctx.catalogue){
    model.geometry.name=name
    model.material=material
    const start=parts.length,geo=model.geometry
    // Use the largest absolute instance scale to bound world-space area.
    // Ignore only sub-texel details in the depth pass. Keep actual cut-outs
    // in the wire meshes, lettering and foliage.
    let count=geo.index.count
    if(model.cast){
      if(['C-rib','plane-support','wing-lamp','avenue-light','wisteria-wire','raceme-seat','dingxin-seat'].includes(name)||name.startsWith('wisteria-twist-')){
        count=shadowPrefix(geo,.00205)
      }else if(/^(vehicle:|e-bike:|parked-bike:|dockless-|balustrade:|campus-rail|tree-stays|stadium-seat|axis:buffer|tree-grate|park-bench|ac$)/.test(name)){
        let scale=1
        for(const group of model.groups.values())for(const m of group)
          scale=Math.max(scale,Math.abs(m[4]),Math.abs(m[5]),Math.abs(m[6]))
        count=shadowPrefix(geo,.00102/(scale*scale))
      }
    }
    model.flush(scene,parts)
    if(model.lod){
      model.lod.coarse.name=name
      for(let i=start;i<parts.length;i++)parts[i].lod=model.lod
    }
    // A nearly 100 m wide cell must not keep every twig and spoke live
    // just because the nearest plant or wheel crosses its range.
    if(/-(?:shoots|sprays)$|^dockless-\d+-parts$/.test(name)){
      const limit=geo.name.endsWith('-shoots')?26:32
      for(let i=start;i<parts.length;i++)parts[i].fineRange=limit
    }
    if(count<geo.index.count){
      for(let i=start;i<parts.length;i++){
        const {mesh}=parts[i]
        mesh.onBeforeShadow=()=>{if(mesh.geometry===geo)geo.setDrawRange(0,count)}
        mesh.onAfterShadow=()=>geo.setDrawRange(0,Infinity)
      }
    }
  }
  ctx.catalogue.clear()
}
