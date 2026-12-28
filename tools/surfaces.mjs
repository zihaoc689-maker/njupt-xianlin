import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {M} from '../src/mesh.js'
import {groupFor,sceneGroups,surfaceSubset} from '../src/surface-batches.js'

// Verify the exact shader text used by the driver. A future edit to a
// fall-through group must never leave a working finish on one facade
// and the default material on an instanced version of that same object.
export function surfaces(ctx){
  const source=readFileSync(new URL('../src/surface.glsl',import.meta.url),'utf8')
  const modes=Object.values(M)
  const ids=text=>[...text.matchAll(/\bcase (\d+):/g)].map(m=>Number(m[1]))
  const cases=ids(source),every=new Set(cases)
  assert.equal(modes.length,new Set(modes).size)
  assert.equal(cases.length,every.size)
  assert(cases.every(id=>modes.includes(id)))
  assert.equal(surfaceSubset(source,every),source)
  assert.equal(ids(surfaceSubset(source,new Set())).length,0)
  const glass=new Set([M.clear,M.canopyGlass,M.arcadePane,M.vinylFlap])
  const opaque=modes.filter(k=>!glass.has(k))
  const defaults=new Set([M.simple,M.water,M.matte])
  for(const k of opaque)assert(every.has(k)||defaults.has(k),'No shader for finish '+k)
  for(const {s,n} of ctx.clear.buffers.values()){
    for(let i=0;i<n;i++)assert(glass.has(s[i]),'Unknown transparent surface')
  }
  const material={},objects=[]
  for(const [id,b] of ctx.b.buffers){
    const modes=new Set(b.s.subarray(0,b.n))
    for(let k of modes)assert.equal(groupFor[k],id&7,'Mixed fixed surfaces '+id)
    objects.push({geometry:{attributes:{styleId:{array:[...modes]}}},material})
  }
  // Also cover all pavement finishes and any styles only visible in
  // another season, without duplicating the terrain in memory.
  for(const mode of opaque)
    objects.push({material,geometry:{attributes:{styleId:{array:[mode]}}}})
  for(const {geometry} of ctx.catalogue.values()){
    objects.push({material,geometry},{material,geometry})
  }
  const groups=sceneGroups({traverse:fn=>objects.forEach(fn)},material)
  assert.equal(groups.reduce((n,g)=>n+g.meshes.length,0),objects.length)
  let biggest=0
  for(const {modes,meshes} of groups){
    assert(meshes.length&&modes.size)
    const program=surfaceSubset(source,modes),included=ids(program)
    biggest=Math.max(biggest,included.length)
    for(let k of modes){
      if(defaults.has(k))continue
      assert(included.includes(k),'Missing case '+k)
      // Nested loops, alpha-test discard and entire texture operations
      // must be identical, including code shared by several labels.
      const body=source.slice(source.indexOf('case '+k+':')).match(/^[\s\S]*?^  \}/m)
      assert(body&&program.includes(body[0]),'Truncated case '+k)
    }
    assert(included.length<cases.length/2,'A family grew into a full-world shader')
  }
  console.log(groups.length+' opaque programs, at most '+biggest+'/'+cases.length+' case labels, '+glass.size+' glass finishes.')
}

