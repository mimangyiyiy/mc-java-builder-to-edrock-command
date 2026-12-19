



window.PK = (function () {
  'use strict'

  
  
  
  
  
  function parseBid(bid) {
    bid = (bid || '').trim()
    let name = bid
    const props = {}
    const m = bid.match(/^([^\[]+)\[(.*)\]$/)
    if (m) {
      name = m[1]
      for (const kv of m[2].split(',')) {
        const i = kv.indexOf('=')
        if (i < 0) continue
        let k = kv.slice(0, i).trim()
        let v = kv.slice(i + 1).trim()
        
        if (v.length >= 2 && (v[0] === '"' || v[0] === "'") && v[v.length - 1] === v[0]) {
          v = v.slice(1, -1)
        }
        
        props[k] = v
      }
    }
    
    const dm = name.match(/^(.*?)\s+(\d+)$/)
    if (dm) {
      name = dm[1]
      const dv = parseInt(dm[2], 10)
      const base = name.replace(/^minecraft:/, '')
      if (base.endsWith('_slab') && !base.includes('double_slab')) {
        props.type = dv & 8 ? 'top' : 'bottom'
      } else if (base.endsWith('_stairs')) {
        props.half = dv & 4 ? 'top' : 'bottom'
        props.facing = ['west', 'north', 'east', 'south'][dv & 3]
      } else if (base.includes('trapdoor')) {
        props.half = dv & 4 ? 'top' : 'bottom'
      } else if (base.endsWith('_door')) {
        props.facing = ['west', 'north', 'east', 'south'][dv & 3]
        props.half = dv & 8 ? 'top' : 'lower'
      }
    }
    name = name.replace(/^minecraft:/, '')
    return { name, props }
  }

  
  
  function normalizeProps(name, props) {
    const isTrue = (v) => v === 'true' || v === '1' || v === 1 || v === true
    if ('top_slot_bit' in props) {
      props.type = isTrue(props.top_slot_bit) ? 'top' : 'bottom'
    }
    if ('upside_down_bit' in props) {
      props.half = isTrue(props.upside_down_bit) ? 'top' : 'bottom'
    }
    if ('open_bit' in props) {
      props.open = isTrue(props.open_bit) ? 'true' : 'false'
    }
    if ('door_hinge_bit' in props) {
      props.hinge = isTrue(props.door_hinge_bit) ? 'right' : 'left'
    }
    if ('direction' in props && !('facing' in props)) {
      
      const facing = { '0': 'south', '1': 'west', '2': 'north', '3': 'east' }[String(props.direction)]
      if (facing) props.facing = facing
    }
    if ('facing_direction' in props && !('facing' in props)) {
      
      const facing = { '2': 'north', '3': 'south', '4': 'west', '5': 'east' }[String(props.facing_direction)]
      if (facing) props.facing = facing
    }
    return props
  }

  
  const NAME_MAP = {
    trapdoor: 'oak_trapdoor',
    wooden_door: 'oak_door',
    wooden_slab: 'oak_slab',
    stone_slab: 'stone_slab',
    wooden_planks: 'oak_planks',
    wooden_stairs: 'oak_stairs',
    wooden_pressure_plate: 'oak_pressure_plate',
    wooden_button: 'oak_button',
    log: 'oak_log',
    grass_block: 'grass_block',
    double_plant: 'sunflower',
  }

  
  
  
  
  function matchVariant(variants, props) {
    let best = null
    let bestCount = -1
    for (const key in variants) {
      if (key === '') {
        if (!best) best = variants[key]
        continue
      }
      let ok = true
      let count = 0
      for (const p of key.split(',')) {
        const i = p.indexOf('=')
        if (i < 0) { ok = false; break }
        const k = p.slice(0, i)
        const v = p.slice(i + 1)
        const pv = props[k]
        if (pv === undefined) { ok = false; break }
        if (pv === v) count++
        else { ok = false; break }
      }
      if (ok && count > bestCount) {
        bestCount = count
        best = variants[key]
      }
    }
    return best
  }

  
  const DEFAULT_PROPS = {
    waterlogged: 'false',
    open: 'false',
    powered: 'false',
    lit: 'false',
    attached: 'false',
    extended: 'false',
    triggered: 'false',
    unstable: 'false',
    in_wall: 'false',
    hinge: 'left',
    shape: 'straight',
    type: 'bottom',
  }

  
  function completeProps(defData, props) {
    const p = Object.assign({}, DEFAULT_PROPS, props)
    if (defData && defData.variants) {
      for (const key in defData.variants) {
        if (!key) continue
        const parts = key.split(',')
        let allMatch = true
        for (const kv of parts) {
          const i = kv.indexOf('=')
          if (i < 0) continue
          const k = kv.slice(0, i)
          const v = kv.slice(i + 1)
          if (p[k] !== undefined && p[k] !== v) { allMatch = false; break }
        }
        if (allMatch) {
          for (const kv of parts) {
            const i = kv.indexOf('=')
            if (i >= 0) {
              const k = kv.slice(0, i)
              if (p[k] === undefined) p[k] = kv.slice(i + 1)
            }
          }
          return p
        }
      }
    }
    return p
  }

  
  function createKernel(models, blockdefs) {
    
    for (const key in models) {
      const m = models[key]
      if (m && m.textures) {
        for (const tk in m.textures) {
          const tv = m.textures[tk]
          if (tv && typeof tv === 'object' && typeof tv.sprite === 'string') {
            m.textures[tk] = tv.sprite
          }
        }
      }
    }

    const modelCache = new Map()
    const modelProvider = {
      getBlockModel(id) {
        const key = id.path
        if (modelCache.has(key)) return modelCache.get(key)
        const data = models[key]
        if (!data) { modelCache.set(key, null); return null }
        const model = Deepslate.BlockModel.fromJson(data)
        model.flatten(modelProvider)
        modelCache.set(key, model)
        return model
      },
    }

    const blockdefCache = new Map()

    
    
    const MULTIPART_DEFAULTS = {
      redstone_wire: { east: 'none', west: 'none', north: 'none', south: 'none' },
    }

    function getBlockDefinition(name) {
      if (blockdefCache.has(name)) return blockdefCache.get(name)
      const data = blockdefs[name] || blockdefs[NAME_MAP[name]]
      let def = null
      if (data) def = Deepslate.BlockDefinition.fromJson(data)
      blockdefCache.set(name, def)
      return def
    }

    
    
    function buildBlock(block) {
      const { name, props } = parseBid(block.bid)
      normalizeProps(name, props)
      const def = getBlockDefinition(name)
      if (!def) return null
      const defData = blockdefs[name] || blockdefs[NAME_MAP[name]]

      const texStack = []
      const atlas = {
        getTextureUV(id) {
          texStack.push(id.path)
          return [0, 0, 1, 1]
        },
      }
      
      
      
      const cull = {
        up: block.vf && block.vf[2] === 0 ? true : undefined,
        down: block.vf && block.vf[3] === 0 ? true : undefined,
        south: block.vf && block.vf[4] === 0 ? true : undefined,
        north: block.vf && block.vf[5] === 0 ? true : undefined,
        west: block.vf && block.vf[1] === 0 ? true : undefined,
        east: block.vf && block.vf[0] === 0 ? true : undefined,
      }

      const id = new Deepslate.Identifier('minecraft', name)
      let mesh = null
      
      try {
        mesh = def.getMesh(id, props, atlas, modelProvider, cull)
      } catch (e) { mesh = null }
      
      if ((!mesh || mesh.quads.length === 0) && def.multipart && MULTIPART_DEFAULTS[name]) {
        try {
          mesh = def.getMesh(id, Object.assign({}, MULTIPART_DEFAULTS[name], props), atlas, modelProvider, cull)
        } catch (e) { mesh = null }
      }
      
      if (!mesh || mesh.quads.length === 0) {
        try {
          mesh = def.getMesh(id, completeProps(defData, props), atlas, modelProvider, cull)
        } catch (e) { mesh = null }
      }
      
      if (!mesh || mesh.quads.length === 0) {
        try {
          mesh = def.getMesh(id, {}, atlas, modelProvider, cull)
        } catch (e) { mesh = null }
      }
      if (!mesh || mesh.quads.length === 0) return null

      const ox = block.x || 0
      const oy = block.y || 0
      const oz = block.z || 0
      const groups = new Map() 

      for (let qi = 0; qi < mesh.quads.length; qi++) {
        const quad = mesh.quads[qi]
        const tex = texStack[qi] || 'missing'
        let g = groups.get(tex)
        if (!g) {
          g = { pos: [], uv: [], nrm: [], idx: [] }
          groups.set(tex, g)
        }
        const vs = quad.vertices()
        const n = quad.normal()
        const base = g.pos.length / 3
        for (let i = 0; i < 4; i++) {
          const v = vs[i]
          g.pos.push(ox + v.pos.x, oy + v.pos.y, oz + v.pos.z)
          g.uv.push(v.texture[0], v.texture[1])
          g.nrm.push(n.x, n.y, n.z)
        }
        g.idx.push(base, base + 1, base + 2, base, base + 2, base + 3)
      }

      const out = []
      groups.forEach((g, tex) => {
        out.push({
          tex,
          pos: new Float32Array(g.pos),
          uv: new Float32Array(g.uv),
          nrm: new Float32Array(g.nrm),
          idx: new Uint32Array(g.idx),
        })
      })
      return out
    }

    return { buildBlock }
  }

  
  const TEX_MAP = {
    'block/grass_block_side': 'grass_block_side',
    'block/grass_block_top': 'grass_block_top',
    'block/grass_block_snow': 'snow',
    'block/glass_pane_top': 'glass_pane_top',
    'block/glass_pane_side': 'glass',
    'block/sea_lantern': 'sea_lantern',
  }

  function texFileName(tex) {
    
    const path = tex.indexOf('block/') === 0 ? tex.slice(6) : tex
    return TEX_MAP[tex] || path
  }

  return {
    parseBid,
    createKernel,
    texFileName,
    matchVariant,
  }
})()
