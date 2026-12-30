uniform sampler2D uLetters, uLeaf, uPetals, uGrass, uRoad, uWall, uBark, uShade, uDay, uDusk, uCity;
uniform float uEvening, uNight, uTime, uSurvey, uWinter, uTraffic;
uniform vec3 uSun, uPlayer;
uniform int uReflectionSteps;
uniform vec4 uBike,uEnclosure,uRoomAxes;
uniform vec4 uPromenade,uWisteria;
uniform sampler2D uArcade,uArcadeShade,uHallImage;
uniform vec2 uHallPlane;
uniform mat4 uHallClip;
uniform vec4 uShopBounds,uBadgeProjector;
uniform vec4 uCast[8],uFootprints[8];
uniform sampler2D uBeamMask;
uniform float uShadowDisc;
uniform vec4 uCrest,uCloth[5],uFirstScript;
uniform vec2 uFlare;
uniform float uLibraryZ;
uniform highp sampler2D uWalkLights;
varying vec3 vWorld;
varying vec3 vWN;
flat in vec2 vWindowSide;
varying vec2 vUV;
flat in float vKind;

float hash(vec2 p) {
  vec3 v = fract(p.xyx * vec3(.1031, .1030, .0973));
  v += dot(v, v.yzx + 33.33);
  return fract((v.x + v.y) * v.z);
}
float grainNoise(vec2 p) {
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
             mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.)),f.x),f.y);
}
// Use the continuous variation of the ground texture for stains. The
// precast wall texture has baked horizontal seams which would cut across
// individual pavers when the deck and building have different bearings.
float mottles(vec2 q){
  return .126+.168*texture2D(uGrass,q).r;
}
float lineGrid(vec2 pos,vec2 size) {
  vec2 w=fwidth(pos)+.0001;
  vec2 l=abs(fract(pos-.5)-.5);
  vec2 d = 1.-smoothstep(size-w*.42,size+w*.48,l);
  d *= min(vec2(1.),size/w*2.);
  return max(d.x,d.y);
}
vec2 skyUV(vec3 dir,float rot) {
  return vec2(atan(dir.z,dir.x)*.15915494+rot,asin(clamp(dir.y,-1.,1.))*.31831+.5);
}
vec3 skyReflection(vec3 dir) {
  vec3 rgb=textureLod(uDay,skyUV(dir,.50),3.4).rgb;
  if(uWinter>.5)rgb=winterLight(dir,uSun,uEvening,rgb);
  else if(uEvening>.001)rgb=mix(rgb,textureLod(uDusk,skyUV(dir,.08),3.6).rgb,uEvening);
  return mix(rgb,rgb*vec3(.035,.069,.147),uNight);
}

vec3 campusGlass(vec3 R,vec3 N,vec3 sky,float farDist){
  float line=smoothstep(-.137,.085,R.y);
  vec3 terrain=mix(vec3(.073,.096,.079),vec3(.016,.027,.049),uNight);
  vec3 horizon=mix(terrain,sky,line);
  if(farDist>159.||R.y>.828||uSurvey>.39)return horizon;
  vec3 origin=vWorld+N*sign(dot(R,N))*.261;
  vec3 result=horizon;
  float stepSize=1.87;
  vec2 lateral=normalize(vec2(R.z,-R.x)+vec2(.00001));
  float day=1.-.825*uNight;
  // A runtime budget keeps shader compilers from unrolling fourteen
  // complete copies of the building and canopy intersection code.
  for(int i=0;i<uReflectionSteps;i++){
    vec3 q=origin+R*stepSize;
    vec2 mid=floor(q.xz)+.5;
    vec2 uv=(mid+vec2(720.,1750.))/vec2(1280.,2048.);
    vec4 cell=floor(textureLod(uCity,uv,0.)*255.+.5);
    if(cell.a>=192.){
      // Return to the reflected wall plane from a point in its footprint.
      float a=cell.g*.0245436926;
      vec2 normal=vec2(cos(a),-sin(a));
      float dir=dot(normal,R.xz);
      if(dir<-.098){
        float t=(dot(mid-origin.xz,normal)+(cell.a-194.)*.25)/dir;
        vec3 at=origin+R*t;
        if(t>1.2&&t<stepSize+1.3&&at.y<cell.r/3.7&&at.y>cell.b/3.7){
          vec2 wall=vec2(dot(at.xz,vec2(-normal.y,normal.x))/4.173,at.y/3.92);
          vec2 b=abs(fract(wall)-.5);
          float glass=(1.-smoothstep(.277,.314,b.x))*(1.-smoothstep(.26,.307,b.y));
          float mullion=(1.-smoothstep(.0,.024,b.x))*.37;
          float seed=hash(floor(wall));
          vec3 pale=mix(vec3(.234,.228,.202),vec3(.366,.361,.353),seed*.43+smoothstep(2.,26.,at.y)*.44);
          vec3 dark=mix(vec3(.046,.084,.133),sky,.159+.106*seed);
          vec3 lit=vec3(.514,.327,.138)*step(.69,seed)*uNight;
          vec3 building=mix(pale*day,dark*day+lit,glass*(1.-mullion));
          result=mix(horizon,building,.74*(1.-smoothstep(29.,146.,t)));
          break;
        }
      }
    }else if(cell.a>.5){
      float kind=floor((cell.a-1.)/63.);
      float radius=(cell.a-kind*63.)/6.;
      vec2 centre=mid+(cell.rg-128.)/9.;
      vec3 crown=vec3(centre.x,cell.b/3.7,centre.y);
      // Analytic ellipsoid silhouettes, with two overlapping cutout layers
      // fixed to the tree. Moving eyes resolve the same branches in every pane.
      float aspect=kind==1.?.57:kind==2.?1.26:1.048;
      vec3 sc=vec3(1.,aspect,1.);
      vec3 ray=R*sc;
      float t=dot((crown-origin)*sc,ray)/dot(ray,ray);
      if(t>1.16){
        vec3 p=origin+R*t-crown;
        float rho=length(p*sc)/radius;
        vec2 local=vec2(dot(p.xz,lateral),p.y*aspect);
        if(rho<1.263){
          float lod=clamp(log2(1.+.11*(t+farDist)),.84,4.63);
          vec2 uv0=local/(radius*2.169)+.5;
          vec2 uv1=fract((local+centre*.327)*.376);
          vec4 leaf=textureLod(uLeaf,(vec2(1.,0.)+clamp(uv0,.012,.988))/vec2(3.,6.),lod);
          vec4 twig=textureLod(uLeaf,(vec2(1.,5.)+uv1)/vec2(3.,6.),lod);
          float coarse=textureLod(uGrass,local*.176+centre*.19,2.73).g;
          float rim=1.04-rho+.195*twig.a+.49*coarse;
          float cover=clamp(.39*leaf.a+.37*twig.a+.64*smoothstep(.013,.46,rim),0.,1.);
          cover*=smoothstep(.0,.24,rim);
          if(cover>.085){
            vec3 green=kind==2.?vec3(.462,.289,.307):vec3(.042,.11,.047);
            float light=.46+.334*leaf.r+.535*twig.r+coarse*.976+.418*p.y/radius;
            result=mix(horizon,green*max(.29,light)*day,cover*.807);
            break;
          }
        }else if(p.y<0.&&p.y>-radius*1.76){
          float bark=1.-smoothstep(.027,.068,abs(local.x)/radius);
          if(bark>.03){
            result=mix(horizon,vec3(.069,.054,.044)*day,bark*.69);
            break;
          }
        }
      }
    }
    stepSize=stepSize*1.21+.893;
  }
  return mix(result,horizon,smoothstep(74.,158.,farDist));
}
// A few metres of apparent depth behind each glazed bay. Wall, floor,
// ceiling, curtains and blinds have distinct parallax as the player walks by.
vec3 windowRoom(vec2 q,vec3 eye,vec3 normalW,float seed,out float shade){
  vec3 side=normalize(vec3(normalW.z,0.,-normalW.x)+vec3(.0001,0.,0.));
  vec2 delta=vec2(dot(-eye,side),-eye.y)/max(.074,abs(dot(normalW,eye)));
  vec2 slope=clamp(delta*vec2(.67,.84),vec2(-5.),vec2(5.));
  vec2 d=max(vec2(.0001),abs(slope));
  vec2 span=mix(q,1.-q,step(vec2(0.),slope))/d;
  float depth=min(.87,min(span.x,span.y));
  vec2 p=q+depth*slope;
  vec3 room=mix(vec3(.049,.073,.086),vec3(.162,.146,.114),seed);
  if(depth>=.869){
    room*=.49+.4*p.y;
    room*=1.-.36*step(.73,fract(5.*p.x))*step(.56,p.y);
    if(p.y<.311)room*=.36;
  }else if(span.x<span.y){
    room*=1.17-depth*.74;
  }else if(p.y>.5){
    room*=.91-depth*.31;
    float lamp=step(.41,fract(p.x*2.))*step(.61,fract(depth*5.5))*step(.28,seed);
    room+=vec3(.43,.446,.395)*lamp*(.15+.85*uNight);
  }else room*=.41;
  float edge=1.-smoothstep(.0,.089,min(min(q.x,1.-q.x),min(q.y,1.-q.y)));
  vec2 fabric=q+.094*slope;
  float curtain=(1.-smoothstep(.12,.137,min(fabric.x,1.-fabric.x)+.04*cos(fabric.y*6.28)))*step(.46,seed);
  float blinds=smoothstep(1.03-seed*.57,1.047-seed*.57,fabric.y)*step(.57,seed);
  shade=max(curtain,blinds);
  room=mix(room,vec3(.294,.307,.317)*(.91+.084*cos(58.*fabric.x)),curtain);
  room=mix(room,vec3(.321,.362,.371)*(.88+.127*sin(146.*fabric.y)),blinds);
  return room*(1.-.51*edge);
}
// A coat, a head and two moving legs. The farther end of a shadow is
// softer than the heel contact. Test the foot position first so a remote
// stretch of paving doesn't pay for the four silhouettes.
float castSegment(vec2 p,vec2 axis,float r,float penumbra){
  float t=clamp(dot(p,axis)/max(.001,dot(axis,axis)),0.,1.);
  float distanceToAxis=length(p-axis*t);
  return 1.-smoothstep(r*.62,r+penumbra,distanceToAxis);
}
float studentShade(vec2 p){
  float occ=0.;
  for(int j=0;j<8;j++){
    vec4 feet=uFootprints[j];
    if(feet.w<=0.)break;
    vec4 light=uCast[j];
    vec2 d=p-light.xy;
    float r2=dot(d,d);
    if(r2>35.)continue;
    vec2 ray=light.zw;
    float at=clamp(dot(d,ray)/max(dot(ray,ray),.01),0.,1.);
    vec2 local=d-at*ray;
    if(dot(local,local)>.63)continue;
    vec2 leg=ray*.367;
    float edge=.031+.113*at+.009*r2;
    float shape=castSegment(d-feet.xy,leg-.744*feet.xy,.081*feet.z,edge);
    shape=max(shape,castSegment(d+feet.xy,leg+.744*feet.xy,.081*feet.z,edge));
    float width=feet.z*mix(.226,.268,smoothstep(.48,.78,at));
    shape=max(shape,castSegment(d-leg,ray*.411,width,edge+.032));
    shape=max(shape,castSegment(d-ray*.852,ray*.123,.149*feet.z,edge+.021));
    occ=max(occ,shape*feet.w*(1.-.329*at));
  }
  return occ;
}

// The ground light map knows nothing about elevation. For trees, also
// evaluate nearby lamp heads in 3D. Use both sides of thin foliage,
// with a smaller, forward-scattered highlight on translucent leaves.
// The sign of the radius distinguishes low frosted globes from
// downward-facing road lanterns.
vec4 lampTexel(int i){
  return texelFetch(uWalkLights,ivec2(i%512,i/512),0);
}
vec3 branchLight(vec3 p,vec3 n,vec3 eye,float blade){
  ivec2 cell=ivec2(floor((p.xz+vec2(720.,1750.))*.125));
  if(cell.x<0||cell.x>=160||cell.y<0||cell.y>=256)return vec3(0.);
  ivec2 list=ivec2(lampTexel(512+cell.x+160*cell.y).rg);
  vec3 total=vec3(0.);
  for(int j=0;j<list.y;j++){
    vec4 l=lampTexel(list.x+j);
    vec3 d=l.xyz-p;
    float q=dot(d,d),limit=l.w*l.w;
    if(q>=limit)continue;
    vec3 light=d*inversesqrt(q+.057);
    float cosine=dot(n,light);
    float low=1.-step(0.,l.w);
    float beam=mix(.29+.71*smoothstep(-.79,.31,light.y),.97,low);
    float leaf=.436+.62*abs(cosine)+.356*pow(max(0.,dot(-eye,light)),3.);
    float diffuse=mix(.107+.927*max(0.,cosine),leaf,blade);
    float power=(1.-smoothstep(.126,1.,q/limit))/(1.+.137*q);
    vec3 tint=mix(vec3(1.,.824,.583),vec3(.929,.974,.941),low);
    total+=tint*(beam*diffuse*power);
  }
  return total/(1.+.28*total);
}

vec4 shopSample(vec2 q){
  return texture2D(uArcade,vec2(q.x,min(.49985,q.y*.5)));
}
vec4 schoolSample(vec2 p){
  vec2 q=(p+vec2(212.,382.))/vec2(224.,420.);
  return texture2D(uArcade,vec2(q.x,max(.50015,.5+q.y*.5)));
}

void surface(inout vec4 base,out vec3 glow,out float occ) {
  #ifdef CLEAR_PANES
    const int k=41;
  #elif defined(CROWN_ONLY)
    const int k=27;
  #else
    int k=int(vKind+.5);
  #endif
  vec3 normalW=normalize(vWN);
  vec3 eye=normalize(cameraPosition-vWorld);
  vec2 pos=vWorld.xz;
  vec2 uv=vUV;
  float distanceToEye=length(cameraPosition-vWorld);
  // On dense planting most fragments fall in the holes around a leaf.
  // Reject those before testing the camera boom or computing lighting.
  vec3 leafColor=vec3(1.);
  #ifdef LEAF_CUTOUT
  if(k==18||k==27||k==54){
    vec4 leaf=texture2D(uLeaf,uv);
    if(leaf.a<(k==27?mix(.48,.32,smoothstep(20.,105.,distanceToEye)):mix(.424,.215,smoothstep(7.,27.,distanceToEye))))discard;
    leafColor=leaf.rgb;
  }
  if(k==18||k==27||k==54||k==62||k==63||k==76){
    // Thin out only the leaves *between* the orbit camera and the student.
    // Use distance to the sightline, not the depth of the whole arch.
    vec3 toHead=uPlayer+vec3(0.,1.36,0.)-cameraPosition;
    float boom=length(toHead);
    if(distanceToEye<boom+.42){
      float along=clamp(dot(vWorld-cameraPosition,toHead)/max(.01,dot(toHead,toHead)),0.,1.);
      float radial=length(vWorld-cameraPosition-toHead*along);
      float cover=smoothstep(.389,.918,radial)*smoothstep(.294,1.038,distanceToEye);
      if(cover<1.&&hash(floor(gl_FragCoord.xy))>cover)discard;
    }
  }
  #endif
  vec2 st=abs(normalW.y)>.7?pos:vec2(dot(vWorld.xz,vec2(normalW.z,-normalW.x)),vWorld.y);
  vec3 c=base.rgb;
  vec3 spec=vec3(0.);
  float ao=1.;
  bool ground=false;
  float branchGain=0.,leafWeight=0.;
  switch(k){
  #ifndef PLANT_PASS
  case 1: case 24: {
    vec3 t=texture2D(uWall,st/4.).rgb;
    c*=(.86+t.g*.87);
    if(k==1)c*=1.-lineGrid(st/vec2(1.18,.64),vec2(.004,.006))*.15;
    ao*=.83+.17*smoothstep(.1,3.,vWorld.y);
    break;
  }
  case 134: case 140: case 141: case 142: {
    bool granite=k!=134;
    vec2 tile=st/(k==142?vec2(.798):granite?vec2(.905,.761):vec2(.604));
    float seam=lineGrid(tile,vec2(granite?.0042:.0023));
    vec2 r=texture2D(uRoad,st*.416).rg;
    float fleck=(r.x-r.y)*.263;
    float tint=hash(floor(tile))-.5;
    c*=(.985+fleck*(granite?.913:.264)+tint*(granite?.042:.022))*(1.-.311*seam);
    ground=normalW.y>.93;
    if(ground&&granite){
      // Mineral clouds and small pits break up the reflected strip lights.
      // The texture and stone boundaries stay fixed while the camera turns.
      float rock=texture2D(uGrass,st*.341).r;
      float pits=texture2D(uRoad,st*1.934).g;
      float layer=grainNoise(st*1.967+floor(tile)*.427)-.5;
      c*=.744+.547*rock+.899*pits+.163*layer+.088*tint;
      if(k==140)c*=vec3(1.074,1.042,.914);
      // The fitness room in 4 has square, buff stone with chalky
      // patches, especially conspicuous in the pool by the rowing machine.
      // Use a different part of the stone for each cut tile.
      if(k==142){
        vec2 vein=st*vec2(1.37,.946)+floor(tile)*.673;
        float pale=smoothstep(.067,.834,grainNoise(vein)+.546*layer+.081*tint);
        float sand=pale*(.834+.19*rock);
        c*=mix(vec3(.97,.893,.739),vec3(1.132,1.174,1.354),sand)*(.996-.074*tint);
      }
      if(k==141){
        // Open decks have weathered flame-finished stone. Reflected
        // light pools across the worn patches without a sharp mirror.
        float wear=texture2D(uWall,pos*.134).r;
        float mineral=texture2D(uGrass,pos*.107).r;
        float cloudy=clamp(.822+.431*mineral+.378*(wear-.43)+.137*tint,.623,1.314);
        float grain=.075*grainNoise(pos*5.17);
        c*=(cloudy+grain)*(1.-.223*seam)*mix(vec3(1.),vec3(1.04,.972,.759),uNight);
        float crossing=1.-smoothstep(42.,61.,abs(pos.x+110.4));
        float wash=pos.y> -271.&&pos.y< -189.?.148:.101;
        spec+=c*vec3(1.,.89,.65)*wash*crossing*uNight;
      }
      if(k==141&&pos.y< -301.){
        // Oblique pool crossing the paving under the uncurtained window.
        float depth=pos.y+324.248;
        float u=pos.x+127.308+depth*.17;
        float edge=1.-smoothstep(1.063,1.214+max(depth,0.)*.179,abs(u));
        float bars=1.-smoothstep(.022,.072+max(depth,0.)*.064,abs(fract(u/.957+.5)-.5));
        spec+=vec3(.282,.252,.196)*uNight*edge*(1.-.474*bars)*(1.-smoothstep(1.273,6.912,depth))*step(.01,depth);
      }
    }
    if(ground&&eye.y>.017){
      // Project overhead fixtures onto the polished floor. A thin blurred
      // secondary image catches the court openings, piers and door reveals.
      vec2 ray=-eye.xz/max(.051,eye.y);
      vec4 here=schoolSample(pos);
      vec2 lampHit=pos+ray*(pos.y> -98.?3.29:3.208);
      vec4 lamp=schoolSample(lampHit);
      vec4 mid=schoolSample(pos+ray*1.592);
      float gloss=(1.-.876*seam)*(.79+fleck*.732)*(.545+.455*smoothstep(.26,.95,1.-eye.y));
      float shape=lamp.g*lamp.g*(1.-smoothstep(9.,31.,length(ray)))*smoothstep(.039,.286,here.r);
      float surface=mid.r*(1.-.684*mid.a);
      vec3 bounce=vec3(.92,.97,1.)*(.115*surface+.036*lamp.r);
      bounce+=vec3(.731,.863,1.)*.536*max(0.,mid.b-.503);
      // Tint the reflected LED highlight as well as the indirect spill.
      float led=smoothstep(.041,.398,.503-lamp.b);
      vec3 lens=mix(vec3(1.,1.,.981),vec3(1.461,.056,.018),led);
      bounce+=vec3(1.,.087,.034)*max(0.,.493-lamp.b)*.581;
      bounce+=lens*shape*(granite?.721:1.075);
      float backdrop=0.;
      // The switched-off information display is visible in all three east
      // foyers. Intersect the reflected ray with its fixed wall plane.
      if(pos.x> -43.72&&pos.x< -30.43&&ray.x<-.039&&pos.y< -96.){
        float z=pos.y+(pos.y> -184.?138.24:pos.y> -277.?229.76:325.12);
        float lift=(-43.206-pos.x)/ray.x;
        vec2 delta=abs(vec2(z+ray.y*lift,lift-1.832))-vec2(2.691,1.436);
        backdrop=(1.-smoothstep(-.062,.104,max(delta.x,delta.y)))*(1.-smoothstep(4.316,5.1,abs(z)));
      }
      float reach=1.-smoothstep(28.,58.,distanceToEye);
      float weight=gloss*reach*(k==141?.071:granite?1.:.819);
      float live=uHallPlane.y*(1.-smoothstep(.026,.064,abs(uHallPlane.x-vWorld.y)));
      if(live>.003){
        vec4 projected=uHallClip*vec4(pos.x,uHallPlane.x,pos.y,1.);
        vec2 screen=projected.xy/projected.w*.5+.5;
        float edge=1.-smoothstep(.463,.5,max(abs(screen.x-.5),abs(screen.y-.5)));
        float rough=k==141?3.5:clamp(.677+.042*distanceToEye,1.,2.337);
        vec3 room=textureLod(uHallImage,screen+vec2(.00042,0.)*fleck,rough).rgb;
        float visible=live*edge;
        float reflected=visible*(k==142?.351:granite?.502:.339)*weight;
        c*=1.-reflected;
        spec+=reflected*room;
        backdrop*=1.-visible;
        // Without an occlusion test the classroom tubes also show up on the
        // other side of a solid wall. Match the analytic glint to the real ray.
        float source=smoothstep(.365,.771,max(room.g,room.r));
        bounce=mix(bounce,bounce*.051+source*shape*lens*vec3(.638,.642,.687),visible);
      }
      if(here.b<.5||lamp.b<.5){
        // The little red display above the Boya doorway is lower than
        // the tubes. Project its luminous face separately from their glow.
        vec2 d=abs(pos+ray*2.61-vec2(-167.893,-217.58));
        float blur=.159+.039*distanceToEye;
        float glow=length(max(d-vec2(.334,.067),vec2(0.)));
        float glint=1./(1.+glow*glow*3.76/(blur*blur));
        float ledHit=glint*smoothstep(.004,.24,.503-min(here.b,lamp.b))*uNight;
        // Saturated core over the pale tile, softer reflection around it.
        c.gb*=1.-.96*ledHit;
        spec.gb*=1.-.83*ledHit;
        spec+=vec3(1.57,.009,.041)*weight*ledHit;
      }
      spec+=bounce*weight*(1.-backdrop)*(1.-.393*here.a);
      c*=1.-(.318*backdrop+.101*mid.a)*weight;
    }
    break;
  }
  case 135: {
    float plaster=texture2D(uWall,st/4.).g;
    float edge=1.-smoothstep(.21,1.317,vWorld.y-.428);
    c*=.927+.153*plaster-.124*edge+.047*grainNoise(st*7.336);
    break;
  }
  case 136: {
    vec2 t=st/.602;
    float line=lineGrid(t,vec2(.0059));
    float tile=hash(floor(t));
    c*=(.966+.063*tile)*(1.-.428*line);
    break;
  }
  case 137: {
    spec+=c*(.525+1.215*uEvening+2.146*uNight);
    break;
  }
  case 138: {
    float ridge=.5+.5*sin(st.x*48.723+.448*sin(st.y*1.773));
    float fold=mix(.441,.921,ridge)*(1.-smoothstep(.23,.79,c.g));
    float reflectance=pow(1.-abs(dot(eye,normalW)),3.);
    float brightness=step(.615,c.g);
    spec+=c*(.089+.17*reflectance+(.127+.224*fold+.481*brightness)*uNight);
    c*=.91-.194*fold;
    break;
  }
  case 139: {
    float finish=texture2D(uRoad,st*.523).g;
    float edge=pow(1.-abs(dot(eye,normalW)),3.);
    c*=.829+.401*finish+.093*grainNoise(st*3.2);
    spec+=c*(.037+.263*edge);
    break;
  }
  case 86: {
    // Ten-centimetre white facing tile. Continue the courses through
    // corners and sills. Fade the joints when they become sub-pixel.
    vec2 q=st/.104;
    float vis=1.-smoothstep(.39,1.14,length(fwidth(q)));
    float joint=lineGrid(q,vec2(.022,.022));
    float body=hash(floor(q));
    float clay=texture2D(uWall,st/3.).g;
    c*=.905+.55*clay+vis*(.084*(body-.5)-.62*joint);
    float sheen=pow(max(0.,dot(reflect(-eye,normalW),uSun)),49.);
    spec+=vec3(.108,.104,.096)*(1.-uNight)*sheen*(1.-joint*vis);
    ao*=.86+.14*smoothstep(.4,4.4,vWorld.y);
    break;
  }
  case 87: {
    // Polished strips on the open ground floor of the teaching block.
    vec2 q=st/.839;
    float seam=lineGrid(q,vec2(.0028));
    float grain=texture2D(uRoad,st/.79).g;
    c*=.733+grain*2.24+.093*hash(floor(q))-.22*seam;
    float rim=pow(1.-abs(eye.y),3.);
    vec3 r=reflect(-eye,normalW);
    vec3 sky=skyReflection(normalize(vec3(r.x,abs(r.y),r.z)));
    spec+=sky*(.079+.169*rim)*(1.-.62*seam);
    ground=true;
    break;
  }
  case 58: {
    // Mineral-finished flat roof, expansion joints, weathered drain runs and
    // changes of aggregate between poured panels. UVs run with each wing.
    vec2 joints=uv/vec2(3.04,2.849);
    float joint=lineGrid(joints,vec2(.012,.011));
    float grain=texture2D(uWall,uv*.097).g;
    float weathering=texture2D(uRoad,uv*.046).r;
    float sampleFade=1.-smoothstep(102.,290.,distanceToEye);
    float batch=hash(floor(joints));
    float drip=1.-smoothstep(.014,.121,abs(fract(uv.x/12.16+.034*grain)-.5));
    c*=(.807+.372*grain+1.62*weathering)
       *(1.+sampleFade*(.159*(batch-.5)-.231*joint-.162*drip));
    c*=1.-.084*(1.-smoothstep(.02,1.14,min(uv.x,uv.y)));
    break;
  }
  case 96: {
    // The parking bay repeats in U, the running length in V is in metres.
    // The upper webs make a continuous herringbone of dog-bone recesses.
    vec2 m=uv*vec2(2.747,1.);
    vec2 block=m/vec2(.242,.201);
    // A full grid cell projects to much less than one pixel toward the
    // horizon. Filter the two axes BEFORE the alternating half-cell shift.
    // The car-bay lines have their own, much larger, world-space pitch.
    vec2 extent=fwidth(block);
    float span=length(extent);
    float farCell=smoothstep(.123,.595,span);
    float AA=clamp(.883*span,.024,.441);
    block.x+=.5*mod(floor(block.y),2.);
    vec2 tile=floor(block);
    vec2 cell=abs(fract(block)-.5);
    float variation=mix(hash(tile),.5,farCell);
    float moss=texture2D(uGrass,pos*.311).g;
    float rough=texture2D(uRoad,pos*vec2(.411,.742)).r;
    float grain=texture2D(uGrass,pos*1.731).r;
    float end=1.-smoothstep(.091,.277,cell.y);
    float bevel=max(max(cell.x+.061*end,cell.y*.972),.768*cell.x+.461*cell.y);
    float lip=.321+.074*moss+.175*rough;
    float inset=1.-smoothstep(lip-AA,lip+AA,bevel);
    float edge=smoothstep(.318-AA,.369+AA,bevel);
    float dirt=smoothstep(.137,.403,.587*moss+.274*grain+.067*variation);
    vec3 stone=c*(.712+2.092*rough+.818*grain+.173*variation-.32*dirt);
    vec3 soil=mix(vec3(.036,.031,.024),vec3(.084,.107,.028),dirt+.17*moss);
    soil*=mix(vec3(1.),vec3(.916,.774,.85),uWinter);
    soil*=.457+2.117*grain+.523*variation;
    float du=max(.001,fwidth(uv.x)*.679);
    float dv=max(.003,fwidth(uv.y)*.716);
    float ink=(1.-smoothstep(.021-du,.021+du,abs(fract(uv.x+.5)-.5)))*min(1.,.043/du);
    float endMark=1.-smoothstep(.099-dv,.099+dv,uv.y);
    float paint=max(ink,endMark)*(.782+.186*edge);
    float grit=texture2D(uRoad,pos*2.531).r;
    float top=clamp(.617+2.36*grit+.837*grain,0.,1.);
    stone=mix(stone,vec3(.836,.844,.836)*top,paint);
    vec3 covered=mix(stone*.804,soil*.938,clamp(4.*lip*lip-.057,.274,.637));
    float seam=lineGrid(block,vec2(.011,.014));
    stone*=1.-.287*seam-.302*(1.-edge);
    c=mix(stone,soil,inset);
    c*=1.-.428*(1.-smoothstep(.017,.071+AA,abs(bevel-lip)))*(1.-AA*2.);
    c=mix(c,covered,farCell);
    ground=true;
    break;
  }
  case 94: {
    // Keep seams continuous across the canteen, gym and activity drives.
    // Low-frequency variations are fixed in world space. Tire marks follow
    // the road UV instead, including through the reverse bend at the clinic.
    vec2 q=mat2(.877571,.479446,-.479446,.877571)*pos;
    float nearRoad=1.-smoothstep(26.,95.,distanceToEye);
    vec2 grid=q/vec2(3.72,4.445);
    float local=hash(floor(grid));
    float grain=texture2D(uRoad,q*.312).g;
    float grit=texture2D(uRoad,q*.973).r;
    float aggregate=texture2D(uRoad,q*.112).g;
    float dirt=mottles(q*.057);
    float ripple=grainNoise(q*.79+vec2(dirt,aggregate)*3.);
    float tide=grainNoise(q*vec2(3.31,2.92)+.84*ripple);
    float rough=texture2D(uGrass,q*.218+vec2(-.136,.291)).r-.304;
    float dust=.423*ripple+.344*tide+1.81*(dirt-.105)+2.39*(aggregate-.062)+.87*rough;
    float patches=smoothstep(.667,.898,dust);
    float dry=1.-smoothstep(.196,.396,dust);
    // Narrow saw cut with a pale abraded lip and intermittent dark grit.
    vec2 seam=grid+(.007*(grain-.063)+.00071*(tide-.5))*vec2(.76,1.);
    float joint=lineGrid(seam,vec2(.00134,.00117));
    float lip=lineGrid(seam,vec2(.00389,.00316));
    float track=abs(fract(uv.x*.282+.036*sin(.16*uv.y)+.029*sin(.37*uv.y))-.5);
    float wear=1.-smoothstep(.013,.117,abs(track-.196));
    float fleck=smoothstep(.069,.083,grit);
    float pits=1.-smoothstep(.04,.055,grain*.77+grit*.23);
    // Fine drag lines from the broom finish, resolved only near the feet.
    float drag=mottles(q*vec2(.025,1.42)+ripple*.02);
    float bands=(drag-.174)*2.14+(grain-.063)*4.94+(grit-.059)*3.828+rough*.568;
    c*=vec3(.917,.933,.968)*(.993+(local-.5)*.087+(aggregate-.062)*4.831+(dirt-.174)*1.832);
    c*=1.+nearRoad*(bands+.042*fleck-.328*pits+.071*dry-.073*wear*(.23+.831*tide));
    c*=mix(vec3(1.),vec3(.818,.787,.766),patches*(.394+.606*nearRoad));
    c*=1.+lip*(.053+.117*ripple)-joint*(.457+.384*tide);
    if(uWinter>.5){
      vec3 N=normalize(vec3((grain-.069)*.344,1.,(grit-.062)*.572));
      float sheen=pow(max(dot(reflect(-eye,N),uSun),0.),72.);
      spec+=vec3(.27,.214,.138)*sheen*(1.-uNight)*(.241+.44*wear+.583*fleck);
    }
    spec+=vec3(.041,.048,.058)*pow(1.-abs(eye.y),4.)*(.57+.43*patches)*(1.-uNight);
    ground=true;
    break;
  }
  case 93: {
    // Tread joints wick rain down the risers. Use two frequencies for
    // the dark mineral inclusions and the much larger weather stains.
    float grain=texture2D(uRoad,st*.81).r;
    float patina=texture2D(uWall,st*vec2(.44,1.41)).g;
    float mottling=grainNoise(vec2(st.x*.834,vWorld.y*3.18));
    float streak=grainNoise(vec2(st.x*13.72+patina*.47,vWorld.y*2.7));
    float damp=smoothstep(.476,.739,mottling*.55+streak*.36+.37*patina-uv.y*.31+grain*.437);
    float joint=lineGrid(uv/vec2(1.019,1.),vec2(.008,.001));
    c*=.724+patina*.484+grain*1.918;
    c*=mix(vec3(1.),vec3(.687,.677,.621),damp*(1.-abs(normalW.y)*.633));
    c*=1.-.314*joint;
    break;
  }
  case 91: case 92: {
    // Light granitic cladding at the sports hall, and matching long
    // pavers laid half a course out of step on the upper landing.
    bool deck=k==92;
    vec2 q=deck?uv:st;
    vec2 slab=q/(deck?vec2(.946,.349):vec2(1.543,.689));
    slab.x+=.5*mod(floor(slab.y),2.);
    float course=hash(floor(slab));
    float grain=texture2D(uRoad,q*1.139).g;
    float vein=mottles(q*vec2(.32,.869));
    float fleck=smoothstep(.088,.167,grain);
    float joint=lineGrid(slab,deck?vec2(.005,.011):vec2(.0014,.0031));
    c*=(.945+vein*.17+grain*.354-.126*fleck+(course-.5)*(deck?.143:.037))*(1.-joint*(deck?.222:.126));
    c*=vec3(.989,.997,1.035);
    ao*=.863+.137*smoothstep(.028,.687,vWorld.y);
    if(deck){
      float detailed=1.-smoothstep(13.,68.,distanceToEye);
      float dust=mottles(pos*.139);
      float stone=texture2D(uRoad,pos*.319).g;
      float chips=1.-smoothstep(.036,.054,grain*.35+stone*.65);
      float cloud=grainNoise(pos*2.392+.76*course+3.28*stone);
      float edge=lineGrid(slab,vec2(.008,.019));
      float wash=smoothstep(.042,.718,.83*cloud-.16*course+.5*vein);
      c*=.988+detailed*(1.927*(dust-.181)+3.06*(stone-.062)-.187*chips+.059*(course-.5)
         -.129*(wash-.38)+edge*.074-joint*.249);
      spec+=vec3(.025,.029,.033)*pow(1.-abs(eye.y),3.)*(1.-uNight);
      ground=true;
    }
    break;
  }
  case 50: {
    // Cut limestone runs in staggered courses across each splayed reveal.
    vec2 p=st/vec2(1.135,.407);
    p.x+=.5*mod(floor(p.y),2.);
    float batch=hash(floor(p));
    float vein=texture2D(uWall,st*vec2(.21,.89)).g;
    float grit=texture2D(uRoad,st*.92).r;
    c*=(.856+vein*.36+grit*.61+.097*batch)*(1.-.167*lineGrid(p,vec2(.0028,.006)));
    c.b*=.955+batch*.079;
    ao*=.84+.16*smoothstep(.05,1.54,vWorld.y);
    break;
  }
  case 52: {
    vec2 tile=uv/vec2(1.2,.6);
    float slot=lineGrid(tile,vec2(.0046,.011));
    vec2 xy=st/.0175;
    float fade=1.-smoothstep(.23,.97,max(fwidth(xy.x),fwidth(xy.y)));
    float hole=(1.-smoothstep(.121,.226,length(fract(xy)-.5)))*fade;
    c*=(.973+.042*hash(floor(tile)))*(1.-.37*slot-.276*hole);
    break;
  }
  case 125: {
    // Folded aluminium storefront. Filter both the rib and its narrow
    // highlight using the screen footprint as the bicycle turns.
    float a=6.2831853*uv.x;
    float spread=fwidth(uv.x);
    float rib=1.-smoothstep(.19,.57,spread);
    float edge=1.-smoothstep(.056,.24,spread);
    float sheet=sin(a)+.33*cos(2.*a)*edge;
    float sheen=pow(max(0.,cos(a-.842)),6.)*edge;
    c*=.964+sheet*.279*rib+.027*grainNoise(uv*vec2(.43,6.1));
    spec+=vec3(.029,.053,.092)*(.12+.66*sheen+.114*sheet*rib)*(1.-.89*uNight);
    break;
  }
  case 51: {
    float x=uv.x;
    float w=fwidth(x)+.001;
    float seam=abs(fract(x-.5)-.5);
    float web=(1.-smoothstep(.016-w*.37,.058+w*.41,seam))*min(1.,.26/w);
    c*=.961-.184*web+.156*texture2D(uWall,st*.12).r;
    spec+=vec3(.082,.093,.101)*pow(max(0.,dot(reflect(-eye,normalW),uSun)),19.);
    break;
  }
  case 2: case 19: case 113: {
    float t=texture2D(uRoad,pos/3.51).g;
    float scuff=texture2D(uRoad,pos/19.).g;
    float grit=texture2D(uRoad,pos*1.08).g;
    float stain=mottles(vec2(pos.x-pos.y*.47,pos.y+pos.x*.47)*.081);
    float patches=smoothstep(.22,.37,stain+scuff*.4);
    if(k==2){
      float track=abs(fract(uv.x*2.+.011*sin(uv.y*.23)+.007*sin(uv.y*.132))-.5);
      float wear=1.-smoothstep(.023,.128,abs(track-.168));
      float lat=1.-smoothstep(0.,.15,min(uv.x,1.-uv.x));
      c*=.145+t*6.4+scuff*3.9+grit*5.1;
      c*=1.+.128*wear-.108*lat-.176*patches;
      // Dark repaved section at the foot of the colonnade.
      float entrance=1.-smoothstep(33.,60.,abs(pos.x));
      entrance*=smoothstep(-20.,-13.,pos.y)*(1.-smoothstep(4.,8.,pos.y));
      c*=1.-.411*entrance;
      // Porous aggregate, larger mottles and occasional narrow tar seals.
      // Retire fine structure at grazing angles before it begins to alias.
      float nearRoad=1.-smoothstep(8.,36.,distanceToEye);
      float fine=texture2D(uRoad,pos*2.73).r;
      float stones=mottles(pos*.297);
      float dark=1.-smoothstep(.032,.061,grit*.68+fine*.32);
      float block=floor(uv.y/19.7);
      float seam=abs(mod(uv.y,19.7)-5.72-.78*uv.x-(stain-.2)*.371-(t-.061)*.194);
      float sealed=(1.-smoothstep(.004,.015+min(.04,fwidth(uv.y))*.37,seam))*step(.611,hash(vec2(block,3.91)));
      float small=texture2D(uRoad,pos*.483).g;
      float pores=1.-smoothstep(.045,.06,small*.695+t*.305);
      float gritLight=smoothstep(.068,.084,t*.62+grit*.38);
      float silt=grainNoise(pos*.7+vec2(.317,.938)*scuff*6.);
      float bed=grainNoise(pos*vec2(3.18,3.38)+silt*.735);
      float oil=smoothstep(.586,.798,silt*.71+.29*bed+.37*patches);
      float scrape=(.94*silt+.72*bed-.83)*lat;
      c*=1.+nearRoad*((fine-.069)*1.34+(stones-.176)*1.23-.224*dark-.27*sealed
           +.129*gritLight-.286*pores+.236*scrape-.098*oil+.093*(bed-.42));
      c*=mix(vec3(1.),vec3(1.111,1.022,.937),smoothstep(.081,.478,lat)*(.48+silt*.52));
      if(uWinter>.5){
        vec3 N=normalize(vec3((grit-.067)*.746,1.,(t-.065)*.548));
        float sheen=pow(max(dot(reflect(-eye,N),uSun),0.),63.);
        spec+=vec3(.128,.081,.049)*sheen*(1.-uNight)*(.461+.274*wear+.63*oil);
      }
      spec+=vec3(.025,.028,.032)*pow(1.-abs(eye.y),4.)*(.57+.43*patches)*(1.-uNight);
    }else{
      float chips=1.-smoothstep(.034,.054,t*.22+grit*.78);
      float scatter=mottles(pos*1.34);
      c*=(.68+t*2.17+grit*1.4+.26*scatter)*(1.-.71*chips-.135*patches);
      if(k==113){
        float closeUp=1.-smoothstep(10.,29.,distanceToEye);
        float edge=1.-smoothstep(.013,.08,min(uv.x,.439-uv.x));
        float holes=grainNoise(pos*9.727+scatter*.417);
        float flakes=grainNoise(36.68*pos);
        float fleck=holes*.52+flakes*.41+scatter*.32-.096*edge;
        float cracked=1.-smoothstep(.316,.438,fleck);
        if(fleck<.334&&distanceToEye<12.)discard;
        c=mix(c*.827,vec3(.271,.267,.272),mix(.244,cracked,closeUp));
      }
    }
    ground=true;
    break;
  }
  case 29: case 33: {
    float grain=mottles(pos/.98);
    float rock=texture2D(uRoad,st*.83).r;
    float span=k==29?.962:1.21;
    float joint=abs(fract(uv.y/span+.5)-.5);
    float fade=1.-smoothstep(18.,95.,distanceToEye);
    float groove=1.-smoothstep(.002,.011+fwidth(uv.y)*.31,joint);
    c*=.59+grain*1.18+rock*3.03;
    c*=1.-fade*(.58*groove+.095*hash(vec2(floor(uv.y/span),.69)));
    if(k==33){
      float border=smoothstep(.2,.314,uv.x);
      c*=.72-.48*border;
      c*=mix(vec3(1.),vec3(.73,.692,.481),smoothstep(.162,.284,grain)*border);
    }else c*=.8+.21*smoothstep(-.008,.075,vWorld.y);
    ground=true;
    break;
  }
  case 59: {
    // Sand-coloured stretcher bond, with a soldier course and steel-blue
    // transverse inlays. Keep a single station reference across both runs.
    float taper=uFlare.y*smoothstep(0.,uFlare.x,pos.y-uPromenade.x);
    float edge=min(uv.x,uPromenade.w-pos.x-taper);
    float line=abs(mod(uv.y+.84,3.96)-1.98);
    float fw=max(.0002,fwidth(uv.y)*.46);
    float band=clamp((.071-line+fw)/(2.*fw),0.,1.)-clamp((-.071-line+fw)/(2.*fw),0.,1.);
    band=mix(band,.036,smoothstep(.33,2.1,fw));
    float border=1.-smoothstep(.239,.243,edge);
    // Differentiate before staggering the alternate rows. Otherwise the
    // half-brick discontinuity makes joints sparkle as the camera moves.
    vec2 block=(uv-vec2(.24,1.085))/vec2(.219,.11);
    vec2 p=mix(block,vec2(edge/.24,uv.y/.33),border);
    vec2 aa=max(fwidth(p),.0003);
    p.x+=.5*mod(floor(block.y),2.)*(1.-border);
    vec2 q=fract(p)-.5,side=abs(q);
    vec2 size=mix(vec2(.013,.026),vec2(.012,.009),border);
    // Integrate across the projected width of a joint, including the
    // opposite edge. Blend alternate courses when several fit in a pixel.
    vec2 radius=aa*.627;
    vec2 d=max(vec2(0.),.5-side-.011*smoothstep(.39,.5,side.yx));
    vec2 joint2=clamp((size-d+radius)/(radius*2.),0.,1.)-clamp((-size-d+radius)/(radius*2.),0.,1.);
    vec2 far=smoothstep(.32,.98,aa);
    float overlap=.5*(1.-smoothstep(.0,min(.485,radius.y),d.y))*(1.-border);
    float even=abs(q.x);
    float alt=clamp((size.x-even+radius.x)/(2.*radius.x),0.,1.)-clamp((-size.x-even+radius.x)/(2.*radius.x),0.,1.);
    joint2.x=mix(joint2.x,alt,mix(overlap,.5,far.y)*(1.-border));
    joint2=mix(joint2,size*2.,far);
    float joint=joint2.x+(1.-joint2.x)*joint2.y;
    vec2 bevel=(1.-smoothstep(size*1.79-radius,size*2.67+radius,d))*min(vec2(1.),size*2.83/aa);
    float light=dot((bevel-joint2)*(1.-smoothstep(vec2(.037),vec2(.289),aa)),sign(q)*vec2(-.178,.132));
    float fade=1.-smoothstep(17.,45.,distanceToEye);
    float pigment=fade*(1.-smoothstep(.15,1.211,aa.y))*(1.-.76*overlap);
    float seed=hash(floor(p));
    float grit=texture2D(uRoad,st*1.219).g;
    float dust=texture2D(uWall,st*.391).g;
    float grain=texture2D(uWall,st*2.71).r;
    c*=mix(vec3(1.),vec3(.945,.761,.698),border);
    c=mix(c,vec3(.19,.255,.277),band*(1.-border));
    c*=(.647+grit*2.21+dust*.66+grain*.44)*(.96+.04*smoothstep(.0,.43,edge));
    float fleck=texture2D(uRoad,uv*3.21).r;
    c*=1.+pigment*(seed-.5)*.158+fade*(light-.646*joint+clamp(fleck-.058,-.079,.1)*1.172);
    c.gb*=1.+(hash(floor(p)+.56)-.5)*.091*pigment;
    c*=1.-.193*(1.-smoothstep(.071,.268,edge))*(.13+.77*dust);
    spec+=vec3(.052,.041,.034)*pow(max(0.,dot(reflect(-eye,normalW),uSun)),26.)*(1.-uNight);
    ao*=.76+.24*smoothstep(0.,.2,edge);
    // Fallen petals collect along the sheltered side of the arch. Blend
    // sub-pixel white and lilac petals into the stone at grazing angles.
    float dz=abs(pos.y-uPromenade.y)-uPromenade.z;
    if(uWinter<.5&&dz<4.2&&uv.x>1.6&&distanceToEye<51.){
      float drift=grainNoise(pos*.98)+.46*grainNoise(pos*3.27);
      float mass=smoothstep(2.29,7.18,uv.x+drift*1.94)*(1.-smoothstep(-.7,4.1,dz));
      // Use two scales to avoid visible repeats. Filter the pigment and
      // its coverage together so a distant petal never turns solid white.
      vec2 at=mat2(.914,.406,-.406,.914)*pos;
      vec4 petal=texture2D(uPetals,at/3.37);
      vec4 fine=texture2D(uPetals,at.yx/vec2(-2.893,2.893)+.7);
      float density=(.237+.942*drift)*mass;
      petal*=smoothstep(.021,.65,density);
      fine*=smoothstep(.53,1.29,density);
      petal=(petal+fine*(1.-petal.a))*(1.-smoothstep(30.,50.,distanceToEye));
      c=c*(1.-petal.a)+petal.rgb;
      spec+=vec3(.21,.19,.3)*petal.a*(1.-uNight);
    }
    ground=true;
    break;
  }
  case 85: {
    // Dark bonded pavers divided by granite bands. The change of finish
    // in front of each teaching block follows the entrances, not mesh UVs.
    vec2 t=vec2(abs(pos.x)-16.45,-pos.y);
    vec2 brick=t/vec2(.224,.112);
    brick.x+=.5*mod(floor(brick.y),2.);
    float body=1.-lineGrid(brick,vec2(.013,.021));
    vec2 slab=t/vec2(.554,.675);
    float slabJoint=lineGrid(slab,vec2(.006,.005));
    float station=abs(mod(t.y-373.94+1.661,3.322)-1.661);
    float bloom=smoothstep(.0,.35,t.x)*smoothstep(.02,.36,(pos.x<0.?11.1:6.)-t.x);
    float grey=1.-smoothstep(.142,.162,station);
    float frame=1.-smoothstep(.09,.126,abs(t.x-.561));
    float fleck=texture2D(uRoad,pos/1.362).g;
    float textureMix=.681+3.182*fleck+mottles(pos/1.246)*.324;
    float detail=1.-smoothstep(9.,36.,distanceToEye);
    c*=textureMix;
    vec3 bond=c*vec3(.759,.769,.802)*(.951+detail*(.124*hash(floor(brick))-.559*(1.-body)));
    float stone=1.-smoothstep(4.22,4.46,min(abs(t.y-371.8),abs(t.y-325.08)));
    stone=max(stone,1.-smoothstep(1.88,2.,abs(t.y-510.4)));
    c=mix(bond,c*vec3(1.12,1.126,1.187)*(1.-.53*slabJoint),max(max(stone,grey),max(frame,1.-bloom)));
    ao*=.739+.261*smoothstep(.0,1.17,t.x);
    ground=true;
    break;
  }
  case 84: {
    // A pair of 2:1 pavers for each four diagonals. Neighbouring
    // cells sharing a long edge use one ID and one colour.
    vec2 p=vec2(pos.x+pos.y,pos.x-pos.y)*6.147;
    vec2 cell=floor(p);
    float m=mod(cell.x+cell.y,4.);
    vec2 size=m<2.?vec2(2.,1.):vec2(1.,2.);
    vec2 start=cell-mod(m,2.)*(size-1.);
    vec2 t=p-start;
    vec2 dx=min(t,size-t);
    float aa=clamp(length(fwidth(p))*.44,.006,.26);
    float mortar=1.-smoothstep(.015-aa,.024+aa,min(dx.x,dx.y));
    float fade=1.-smoothstep(12.,37.,distanceToEye);
    float rim=1.-smoothstep(.131,.152,uv.x);
    c*=.56+.62*mottles(pos/.92)+3.39*texture2D(uRoad,pos/1.53).g;
    c*=.99+((hash(start)-.5)*.214-.52*mortar)*fade*(1.-rim)+rim*.17;
    ground=true;
    break;
  }
  case 30: {
    vec2 p=uv/vec2(.31,.62);
    p.y+=.5*mod(floor(p.x),2.);
    float joint=lineGrid(p,vec2(.009,.006));
    float fade=1.-smoothstep(21.,68.,distanceToEye);
    float h=hash(floor(p));
    float stone=mottles(st/.96);
    float grit=texture2D(uRoad,st/1.65).g;
    float wet=mottles(st/5.8);
    c*=.53+.63*stone+3.39*grit+.51*wet;
    c*=1.+(h-.5)*.24*fade-joint*.54;
    c*=mix(vec3(.94,.935,.91),vec3(1.),smoothstep(0.,.24,uv.x));
    ground=true;
    break;
  }
  case 31: {
    vec2 p=abs(uv-.5);
    float steel=max(p.x*2.,p.y*2.);
    float frame=1.-smoothstep(.927,.946,steel);
    float slots=smoothstep(.832,.855,steel);
    float bars=1.-smoothstep(.244,.34,abs(fract(uv.x*14.)-.5));
    float brace=1.-smoothstep(.029,.055,p.y);
    float grate=max(max(slots,bars),brace);
    c*=.41+texture2D(uRoad,pos/.63).g*9.6;
    c*=frame*(.12+grate*.89);
    c+=vec3(.066,.055,.048)*(1.-smoothstep(.01,.039,abs(steel-.87)));
    spec+=vec3(.056)*frame*grate*(1.-uNight);
    ground=true;
    break;
  }
  case 32: {
    vec2 p=uv-.5;
    float r=length(p);
    if(r>.5)discard;
    float rust=texture2D(uBark,pos*1.18).g;
    float ring=1.-smoothstep(.003,.01,abs(r-.449));
    vec2 crossed=vec2(p.x+p.y,p.x-p.y);
    float tread=lineGrid(crossed*14.,vec2(.082));
    float centre=1.-smoothstep(.17,.182,r);
    c*=vec3(.69,.61,.52)+rust*1.41;
    c*=1.-.85*ring+.3*tread*(1.-centre)-.62*smoothstep(.467,.493,r);
    c+=vec3(.078)*(1.-smoothstep(.005,.012,abs(r-.176)));
    c+=vec3(.068)*(1.-smoothstep(.006,.015,min(abs(r-.39),abs(r-.132))));
    c*=1.-.84*(1.-smoothstep(.014,.024,length(vec2(abs(p.x)-.34,p.y))));
    spec+=vec3(.035)*tread*(1.-uNight);
    ground=true;
    break;
  }
  case 34: {
    vec2 tiles=uv/vec2(.46,.29);
    tiles.x+=mod(floor(tiles.y),2.)*.5;
    float joint=lineGrid(tiles,vec2(.007,.012));
    float band=1.-smoothstep(.126,.136,min(uv.x,3.34-uv.x));
    float grain=texture2D(uRoad,pos/1.65).g;
    c*=(.61+4.64*grain+.082*hash(floor(tiles)))*(1.-.39*joint-.33*band);
    ground=true;
    break;
  }
  case 25: {
    float u=uv.x/.354;
    float bars=1.-smoothstep(.193,.302,abs(fract(4.*u)-.5));
    float end=smoothstep(.059,.146,abs(fract(uv.y/.35)-.5));
    float l=lineGrid(uv/.354,vec2(.012));
    c*=(.74+texture2D(uRoad,pos/.86).g*2.17)*(1.-l*.33+.21*bars*end);
    c*=1.-.27*(1.-smoothstep(.046,.18,abs(fract(4.*u-.25)-.5)));
    ground=true;
    break;
  }
  #endif
  case 28: {
    if(uWinter>.5)c=mix(c,vec3(1.,.764,.415)*(.051+c.g),.639);
    c*=.51+.56*uv.y;
    ground=true;
    break;
  }
  #ifndef PLANT_PASS
  case 3: {
    vec3 t=texture2D(uGrass,pos/3.7).rgb;
    vec3 big=texture2D(uGrass,vec2(pos.x*.042+pos.y*.016,pos.y*.042-pos.x*.016)).rgb;
    c*=vec3(.34+1.55*t.g+.66*big.r,.34+1.58*t.g+.65*big.g,.36+t.g+.62*big.g);
    vec3 grassMicro=texture2D(uGrass,pos*.82).rgb;
    c*=vec3(.93,.98,.99)*(.96+(1.-uSurvey)*(.081*sin(pos.x*.069+sin(pos.y*.04)*3.)+.072*sin(pos.y*.205+cos(pos.x*.047))));
    c*=.77+grassMicro.g*1.18;
    c=mix(c,c*vec3(.76,.91,.81),smoothstep(.31,.62,big.r));
    // Cross-cut grass and pale patches in the winter rye under the trees.
    float stripes=cos(pos.x*2.242+.088*pos.y+.38*sin(pos.y*.141));
    float turf=smoothstep(.143,.267,grassMicro.g*.384+big.g*.442+t.r*.225);
    float mixed=smoothstep(.14,.358,t.g*.472+big.r*.377+.207*grassMicro.g);
    float cut=(1.-smoothstep(12.,42.,max(abs(pos.x+108.)*.38,abs(pos.y+586.))))*(1.-uSurvey);
    c*=mix(vec3(1.),mix(vec3(1.074,1.013,.817),vec3(.81,.939,1.037),turf),.778);
    c*=1.+cut*(stripes*.044+.086*mixed-.044)+(.091*mixed-.037)*(1.-uSurvey);
    // Dormant turf visible across the open meadow from Juyuan to the
    // stadium. Do not tint the athletics surface or the terrace planting.
    float north=-pos.y;
    float verge=min(191.,136.+.304*(north-648.))-pos.x;
    float field=smoothstep(636.,665.,north)*(1.-smoothstep(863.,895.,north));
    field*=smoothstep(-4.,10.,verge)*(1.-smoothstep(39.,63.,verge));
    field*=1.-smoothstep(.2,2.9,vWorld.y);
    vec2 copse=abs(pos-vec2(-44.6,-411.46))-vec2(22.9,43.6);
    field=max(field,(1.-smoothstep(.1,2.6,max(copse.x,copse.y)))*.82);
    vec2 archive=abs(pos-vec2(51.,-673.4))-vec2(48.,13.1);
    field=max(field,1.-smoothstep(0.,9.,max(archive.x,archive.y)));
    vec2 stadium=mat2(.877571,.479446,-.479446,.877571)*(pos-vec2(-178.56,-1357.44));
    vec2 lawnField=abs(stadium-vec2(95.,52.))-vec2(46.,59.);
    vec2 woodsEdge=abs(stadium-vec2(226.,95.))-vec2(107.,24.);
    float parched=min(max(lawnField.x,lawnField.y),max(woodsEdge.x,woodsEdge.y));
    field=max(field,1.-smoothstep(-1.,6.,parched));
    vec3 dry=vec3(.618,.504,.287)*(.646+.397*mixed+.319*turf+.441*grassMicro.g);
    if(uWinter>.5){
      // Keep cooler green pockets in the shelter of banks and stands
      // of trees. On the exposed verges the dry cut ends catch the sun.
      float open=smoothstep(.118,.274,.51*big.g+.361*t.g+.14*grassMicro.g);
      float deep=smoothstep(.214,.398,.44*t.g+.37*big.r+.27*grassMicro.b);
      vec3 sward=mix(vec3(.281,.207,.119),vec3(.531,.439,.299),open);
      vec3 sedge=vec3(.213,.236,.091)*(.74+.377*open);
      sward=mix(sward,sedge,deep);
      sward*=.532+.238*mixed+.279*turf+.67*grassMicro.g;
      // The maintained lawn between the west road, the wish tree and
      // the library stays green in the December ride. Ease the colour up
      // to the curved kerb, keeping leaf litter on the bank beyond it.
      float alongWest=clamp(north-535.,-32.,177.);
      float westEdge=-224.7-.192*alongWest-.00147*alongWest*alongWest;
      float rye=smoothstep(-1.,7.,pos.x-westEdge)*(1.-smoothstep(-18.,-8.,pos.x));
      rye*=smoothstep(521.,532.,north)*(1.-smoothstep(621.,653.,north));
      rye*=1.-smoothstep(.12,1.33,vWorld.y);
      // Winter grass under the sheltered classroom galleries is greener
      // than the exposed ground on the other side of these buildings.
      if(pos.x> -182.&&pos.x< -47.&&north>125.&&north<337.){
        float court=min(abs(pos.x+62.785)-15.34,abs(pos.x+162.23)-19.65);
        float yard=min(min(abs(north-138.24),abs(north-229.76)),abs(north-325.12));
        rye=max(rye,1.-smoothstep(-.247,.779,max(court,yard-9.45)));
      }
      float band=cos(pos.x*.796+pos.y*.101+.127*big.g);
      vec3 cool=c*vec3(.932,1.059,.828)*(.993+.047*band);
      c=mix(c,sward,clamp(.622+.233*open+.117*mixed,.59,.931));
      c=mix(c,cool,rye*(.801+.12*turf));
    }
    c=mix(c,dry,field*clamp(.591+.365*turf+.177*big.g,0.,.937));
    // The sheltered floor of the poplar stand is dark humus and windblown
    // litter, with only a few patches of winter grass. The open field runs
    // into it gradually rather than ending at a geometric boundary.
    vec2 strip=abs(stadium-vec2(223.,95.4))-vec2(79.,26.);
    float wood=1.-smoothstep(-2.3,6.8,max(strip.x,strip.y));
    vec2 yard=abs(stadium-vec2(322.,79.))-vec2(33.3,16.9);
    float rawEarth=1.-smoothstep(-1.2,6.4,max(yard.x,yard.y));
    c*=1.-.418*(1.-smoothstep(-.5,3.5,max(lawnField.x,lawnField.y)));
    if(wood+rawEarth>.001){
      vec3 flecks=texture2D(uGrass,stadium*vec2(-1.823,1.913)+t.rg*.143).rgb;
      float clump=smoothstep(.16,.363,.33*t.g+.21*big.r+.46*grassMicro.r);
      vec3 soil=mix(vec3(.125,.091,.069),vec3(.203,.155,.117),mixed);
      soil=mix(soil,vec3(.153,.205,.055),clump);
      soil=mix(soil,vec3(.241,.184,.139),rawEarth);
      float detail=.76*t.g+.688*big.r+.94*grassMicro.g+1.007*flecks.r;
      float litter=smoothstep(.156,.306,flecks.g+flecks.b*.19);
      vec3 leaf=mix(vec3(.064,.033,.018),vec3(.359,.243,.149),litter);
      soil=soil*(.313+detail)+(.51-.21*clump)*(leaf-.121);
      c=mix(c,soil,clamp(max(wood,rawEarth),0.,1.));
    }
    // Brown rye along Qingchun Road and under the bare orchard beside
    // the last turn before the service centre.
    vec2 rel=pos-vec2(218.607,-1101.083);
    vec2 q=vec2(dot(rel,vec2(.87758,-.47943)),dot(rel,vec2(.47943,.87758)));
    vec2 lawn=abs(q-vec2(-130.,-39.))-vec2(72.,79.);
    vec2 court=abs(q-vec2(-7.,-47.))-vec2(84.,43.);
    float dryEdge=min(max(lawn.x,lawn.y),max(court.x,court.y));
    float rye=(1.-smoothstep(-5.,7.,dryEdge))*(1.-smoothstep(.32,2.3,vWorld.y));
    float park=1.-smoothstep(-74.,-52.,q.y);
    vec3 dormant=mix(vec3(.538,.444,.283),vec3(.351,.253,.157),park);
    c=mix(c,dormant*(.72+.77*big.r+.754*t.g+.531*grassMicro.g),rye*clamp(.693+.383*mixed-.146*turf,.33,.944));
    // Fallen leaves collect on the shoulders of the concrete walk. The
    // more distant meadow has a broad, broken patch of uncut rye.
    vec2 groveLocal=q+vec2(158.608,53.515);
    if(abs(groveLocal.x+129.)<88. && abs(groveLocal.y+4.)<49.){
      float u=-groveLocal.x;
      float centre=19.65-5.45*smoothstep(59.,77.,u)+7.46*smoothstep(79.,111.,u)-4.38*smoothstep(180.,195.,u);
      float envelope=smoothstep(42.,55.,u)*(1.-smoothstep(189.,212.,u));
      float bank=1.-smoothstep(3.6,9.2,abs(groveLocal.y-centre-1.66)+turf*1.9);
      float fall=1.-smoothstep(0.,29.,abs(u-65.));
      float dryPatch=1.-smoothstep(30.,42.,abs(groveLocal.y+9.));
      vec3 pale=mix(vec3(.192,.119,.051),vec3(.51,.342,.212),turf);
      pale=mix(pale,vec3(.252,.23,.107),mixed*.71);
      c=mix(c,pale*(.72+big.g+t.g*1.26),dryPatch*envelope*uWinter*.65);
      vec3 soil=mix(vec3(.112,.063,.039),vec3(.249,.171,.091),mixed);
      vec3 mulch=mix(vec3(.061,.041,.023),vec3(.493,.288,.159),smoothstep(.125,.291,grassMicro.g));
      soil=mix(soil,mulch,.17+fall*.381);
      float fragments=smoothstep(.085,.398,t.g*.31+big.r*.21+grassMicro.g*.53);
      soil=mix(soil,vec3(.126,.16,.049),fragments*.711*(1.-fall));
      c=mix(c,soil*(.54+t.g+1.41*grassMicro.g),bank*envelope*(.346+.501*uWinter));
      float depth=smoothstep(.125,.534,-vWorld.y+.084*(grassMicro.g-.21));
      c=mix(c,soil*vec3(.686,.671,.612)*(.48+2.217*grassMicro.g+t.g),depth*.89);
    }
    float grain=texture2D(uGrass,pos*vec2(2.09,1.16)+t.gb).g;
    c*=1.+(grain-.215)*1.026*(1.-smoothstep(3.,18.,distanceToEye));
    ground=true;
    break;
  }
  case 70: {
    // Pale stone slabs and the nested, grey/red inlays visible along the
    // pedestrian axis between the south colonnade and the teaching blocks.
    vec2 p=pos+vec2(0.,52.5);
    vec2 slab=p/vec2(1.02,.68);
    vec2 grid=abs(mod(p+vec2(5.1,3.4),vec2(10.2,6.8))-vec2(5.1,3.4));
    vec2 dd=max(fwidth(p),.002);
    float joint=lineGrid(slab,vec2(.005,.008));
    float seed=hash(floor(slab));
    float bands=min(abs(abs(p.x)-5.10),abs(abs(p.x)-9.336));
    float vertical=1.-smoothstep(.139-dd.x,.139+dd.x,bands);
    float lateral=1.-smoothstep(.146-dd.y,.146+dd.y,grid.y);
    float margin=1.-smoothstep(.038-dd.x,.038+dd.x,abs(bands-.284));
    float narrow=1.-smoothstep(.042-dd.y,.042+dd.y,abs(grid.y-.286));
    float inset=max(vertical,lateral);
    float rose=smoothstep(.08,.19,bands)*smoothstep(.08,.19,grid.y);
    float border=1.-smoothstep(.237,.256,min(abs(mod(p.x+2.55,5.1)-2.55),abs(grid.y-3.4)));
    float grit=texture2D(uRoad,st*.93).g;
    float fleck=texture2D(uWall,st*.366).g;
    float small=texture2D(uGrass,st*vec2(1.11,2.81)).r;
    c=mix(c,c*vec3(.923,.712,.632),border*.73*rose);
    c=mix(c,vec3(.185,.192,.208),max(inset,max(margin,narrow)*.73));
    c*=.557+grit*2.789+fleck*.552+.382*small+.165*(seed-.57);
    c*=1.-.528*joint;
    ground=true;
    break;
  }
  case 77: {
    // Cast glass blocks with a frosted concave centre, polished rim and
    // a white cement joint. The glass and the joints are different depths.
    vec2 cell=uv/.205;
    vec2 q=fract(cell)-.5;
    float weight=max(abs(q.x),abs(q.y));
    float seed=hash(floor(cell));
    float blur=smoothstep(.17,.85,length(fwidth(cell)));
    float mortar=smoothstep(.433,.486,weight);
    float rim=smoothstep(.339,.397,weight)*(1.-mortar);
    float gleam=sin(14.*q.y+2.*sin(5.*q.x)+seed*13.);
    vec3 n=normalize(normalW+.095*vec3(q.x,gleam,q.y));
    vec3 ref=reflect(-eye,n);
    vec3 sky=skyReflection(normalize(vec3(ref.x,abs(ref.y),ref.z)));
    c*=mix(.52+.29*seed+.057*gleam+.41*rim,.77,blur);
    spec+=sky*mix(.22+.12*q.y+.26*rim,.26,blur);
    c=mix(c,vec3(.774,.791,.766),mortar*(1.-blur));
    bool stair=pos.x< -81.&&pos.x> -144.&&pos.y< -96.&&pos.y> -357.;
    float pane=mix(seed,.5,blur);
    float refraction=mix(.059*(1.-rim)+.095*rim+.137*pow(max(0.,gleam),6.),.084,blur);
    spec+=(stair?vec3(.679,.674,.591)*refraction:vec3(.48,.326,.157))*(.516+.27*pane)*uNight;
    break;
  }
  case 76: {
    branchGain=.763;leafWeight=1.;
    vec2 p=vec2(pos.x+.397*pos.y, vWorld.y+pos.y*.68-pos.x*.17);
    float grain=texture2D(uGrass,p*1.51).g;
    float clumps=texture2D(uGrass,p*.461).r;
    float flecks=texture2D(uWall,p*1.451).g;
    c*=.287+2.34*grain+.945*clumps+1.18*flecks;
    c*=.64+.414*smoothstep(.09,1.,vWorld.y);
    // Inside each mass of foliage project two leaf sprays in different
    // directions. Mirrored UVs keep the atlas cell continuous at the joins.
    // Gradients before wrapping keep the very small leaves stable at speed.
    float sheen=0.;
    if(distanceToEye<45.){
      vec2 a=vec2(dot(pos,vec2(.656,.395)),vWorld.y*.623-pos.y*.479+.162*pos.x);
      vec2 q=vec2(dot(pos,vec2(-.596,.693)),vWorld.y*.79+.289*pos.x-.107*pos.y)+.47;
      vec2 delta=vec2(.232,.116);
      vec4 foliageA=textureGrad(uLeaf,vec2(.5,.75)+(abs(2.*fract(a*.5)-1.)-.5)*delta,dFdx(a)*delta,dFdy(a)*delta);
      vec4 foliageB=textureGrad(uLeaf,vec2(.167,.25)+(abs(2.*fract(q*.5)-1.)-.5)*delta,dFdx(q)*delta,dFdy(q)*delta);
      float cluster=foliageA.g*foliageA.a+foliageB.r*foliageB.a*(1.-.926*foliageA.a);
      float nearMix=1.-smoothstep(18.,44.,distanceToEye);
      c*=mix(1.,.484+1.179*cluster,nearMix);
      sheen=nearMix*smoothstep(.746,.978,cluster)*max(.0,.238+.762*normalW.y);
    }
    spec+=(c*(.143+.126*max(normalW.y,0.))+vec3(.043,.071,.032)*sheen)*(1.-uNight);
    break;
  }
  case 80: {
    // Long, surveyed paving courses. Filter BOTH joint directions by
    // footprint so they resolve into even stone at a low grazing angle.
    vec2 raw=pos-vec2(136.32,-960.);
    vec2 local=vec2(dot(raw,vec2(.28147,-.95954)),dot(raw,vec2(.95954,.28147)));
    vec2 course=local/vec2(1.246,.792);
    float joint=lineGrid(course,vec2(.003,.0047));
    float band=lineGrid(course/vec2(5.,6.),vec2(.003,.004));
    float grit=texture2D(uRoad,local*.71).g;
    float grain=.925+grit*.649+(hash(floor(course))-.5)*.061*(1.-smoothstep(18.,57.,distanceToEye));
    float stain=mottles(local*.116);
    c*=vec3(.978,.989,1.032)*grain*(1.-.228*joint-.184*band)*(.953+.215*stain);
    ground=true;
    break;
  }
  case 79: {
    // Honed stone of the memorial. A few narrow translucent veins follow
    // a tilted plane through the plinth, ribs and projecting relief blocks.
    vec2 rock=vec2(vWorld.x+.534*vWorld.z,vWorld.y-.323*vWorld.z);
    float bed=grainNoise(.814*rock+vec2(2.87,.14));
    float cloud=grainNoise(rock*vec2(.382,1.36)+bed*.74);
    float vein=abs(fract(rock.y*.451+rock.x*.162+cloud*.181+.632*bed)-.5);
    float chip=texture2D(uRoad,st*vec2(.659,.917)).r;
    c*=.901+.09*cloud+.065*bed+.414*chip;
    c*=1.-.078*(1.-smoothstep(.001,.016,vein));
    c*=1.-.097*(1.-smoothstep(.015,.31,vWorld.y));
    float polished=max(dot(reflect(-eye,normalW),uSun),0.);
    spec+=vec3(.089,.083,.074)*pow(polished,23.);
    break;
  }
  case 75: {
    // Weathered practice wall beyond the south tennis courts.
    float pore=texture2D(uRoad,st*1.61).g;
    float sand=texture2D(uWall,st*1.318).r;
    float runoff=grainNoise(st*vec2(3.108,.389));
    float seep=grainNoise(st*vec2(27.45,1.346));
    float dark=smoothstep(.438,.769,.71*runoff+.29*seep);
    float foot=1.-smoothstep(.078,1.236,vWorld.y+.627*sand-.251*runoff);
    c*=.671+.872*sand+1.316*pore-.298*dark;
    c*=mix(vec3(1.),vec3(.594,.669,.619),foot);
    break;
  }
  case 74: {
    // Bush-hammered granite at the foot of the rainbow stair. Dark joint
    // strips flank the approach and small warning studs catch the sunlight.
    vec2 court=vec2(pos.y+590.08,31.36-pos.x);
    vec2 p=(court-vec2(.3,14.28))/vec2(.6,.603);
    float joint=lineGrid(p,vec2(.005,.005));
    float fleck=texture2D(uRoad,pos*1.783).r;
    float quartz=mottles(pos*.87);
    float wet=mottles(pos*.244);
    float slab=hash(floor(p));
    float stripe=min(abs(abs(court.x)-3.6),abs(abs(court.x)-7.2));
    float ribbon=min(stripe,abs(court.y-25.14));
    float rw=clamp(.5*fwidth(ribbon),.001,.161);
    float inlay=(1.-smoothstep(.146-rw,.146+rw,ribbon))*smoothstep(13.8,14.31,court.y);
    float edge=1.-smoothstep(.095,.171,abs(abs(court.x)-11.34));
    c*=(.523+.214*slab+2.48*fleck+.71*quartz+.346*wet)*(1.-joint*.419);
    c*=mix(vec3(1.),vec3(.441,.465,.51),max(inlay,edge));
    vec2 warn=abs(vec2(abs(court.x)-2.10,court.y-15.183))-vec2(.908,.303);
    float mask=1.-smoothstep(-.004,.004,max(warn.x,warn.y));
    vec2 dotpos=court/.0603;
    float fw=max(.008,length(fwidth(dotpos))*.32);
    vec2 delta=fract(dotpos)-.5;
    float h=1.-smoothstep(.203-fw,.203+fw,length(delta));
    float relief=dot(delta,vec2(-1.07,.73))*h*(1.-smoothstep(.041,.412,fw));
    c=mix(c,c*vec3(1.431,1.144,.517)*(.92+relief+h*.16),mask);
    ao*=.72+.28*smoothstep(14.27,14.685,court.y+max(0.,abs(court.x)-6.98));
    // Transverse insets of split dark pavers along the lawn.
    vec2 key=abs(vec2(mod(court.x+2.117,4.234)-2.117,court.y-32.117))-vec2(.462,3.172);
    float fill=(1.-smoothstep(-.008,.015,max(key.x,key.y)))*smoothstep(8.,12.,abs(court.x));
    vec2 bond=court/vec2(.222,.112);
    bond.x+=.5*mod(floor(bond.y),2.);
    float seams=lineGrid(bond,vec2(.014,.023));
    c=mix(c,vec3(.345,.335,.307)*(.57+2.147*fleck+quartz*.62+.21*hash(floor(bond)))*(1.-.64*seams),fill);
    ground=true;
    break;
  }
  case 101: {
    // The two sides of the gate use the same module of sawn granite.
    // Pale cross bands on the inside turn to rose granite on the lawn.
    vec2 slab=pos/vec2(.626,.626);
    float grout=lineGrid(slab,vec2(.0055));
    float slabTone=hash(floor(slab));
    vec2 d=abs(mod(pos+vec2(1.565,1.565),3.13)-vec2(1.565));
    vec2 aa=clamp(fwidth(pos)*.61,vec2(.001),vec2(.74));
    float outer=step(27.5,pos.y);
    vec2 border=vec2(.143+.021*outer);
    vec2 line=vec2(1.)-smoothstep(border-aa,border+aa,d);
    vec2 cut=vec2(1.)-smoothstep(vec2(.006),vec2(.006)+aa,abs(d-border));
    cut*=1.-smoothstep(vec2(.012),vec2(.095),aa);
    float fleck=texture2D(uRoad,pos*2.412).g;
    float cloud=texture2D(uWall,pos*.611).g;
    float damp=texture2D(uGrass,pos*.193).g;
    c*=mix(vec3(.856,.876,.922),vec3(.846,.848,.85),outer);
    vec3 band=mix(vec3(1.28,1.262,1.238),vec3(.994,.777,.685),outer);
    c*=mix(vec3(1.),band,max(line.x,line.y));
    c*=.543+3.462*fleck+.327*cloud+.252*damp+.118*slabTone;
    c*=1.-.422*grout-.257*max(cut.x,cut.y);
    float sparkle=pow(max(0.,dot(reflect(-eye,normalW),uSun)),24.);
    spec+=vec3(.164,.146,.13)*sparkle*(.61+4.1*fleck)*(1.-uNight);
    ground=true;
    break;
  }
  case 102: {
    // Slightly reflective blue-grey stone with small white felspar grains.
    vec3 R=reflect(-eye,normalW);
    float grain=texture2D(uRoad,st*3.71).g;
    float inclusions=texture2D(uRoad,st*1.327).b;
    float stratum=texture2D(uWall,st*.324).r;
    c*=.53+3.28*grain+.925*inclusions+.33*stratum;
    vec3 sky=skyReflection(normalize(vec3(R.x,abs(R.y),R.z)));
    float gloss=.037+.18*pow(1.-abs(dot(eye,normalW)),3.);
    spec+=gloss*sky*(1.-.868*uNight)*(.694+2.48*grain);
    spec+=vec3(.303,.272,.214)*pow(max(0.,dot(R,uSun)),75.)*(1.-uNight);
    break;
  }
  case 67: {
    // Flamed stone in staggered courses, with inlaid dark borders around
    // the central walkway, the flag pedestal and the entrance threshold.
    vec2 p=pos/vec2(1.08,.72);
    p.x+=.5*mod(floor(p.y),2.);
    float joint=lineGrid(p,vec2(.005,.006));
    float slab=hash(floor(p));
    float vein=mottles(pos*.416);
    float grit=texture2D(uRoad,pos*1.691).g;
    float width=abs(abs(pos.x)-2.789);
    float threshold=min(abs(pos.y-57.122),abs(pos.y-21.558));
    float d=min(width,threshold);
    float aa=clamp(fwidth(d),.003,.37);
    float edging=1.-smoothstep(.193-aa,.193+aa,d);
    float accent=1.-smoothstep(.041-aa,.041+aa,abs(d-.396));
    float rim=1.-smoothstep(.017-aa,.017+aa,abs(d-.188));
    c*=vec3(.947,.979,1.019)*(.469+.937*vein+grit*2.917+.156*slab);
    c*=1.-.355*edging-.26*accent+.146*rim-.44*joint;
    c=mix(c,c*vec3(1.227,1.038,.932),smoothstep(.4,3.,abs(pos.x)-3.122));
    spec+=vec3(.193,.199,.207)*pow(max(0.,dot(reflect(-eye,normalW),uSun)),27.)*(1.-uNight);
    ground=true;
    break;
  }
  case 4: case 12: case 20: {
    vec2 tiles=st/vec2(.98,.55);
    if(k==12) tiles=st/vec2(.35,.155);
    if(k==12)tiles.x+=mod(floor(tiles.y),2.)*.5;
    float h=hash(floor(tiles));
    float ft=texture2D(uRoad,st/5.).r;
    if(k!=20){
      float l=lineGrid(tiles,k==4?vec2(.005,.009):vec2(.015,.03));
      float f=1.-smoothstep(20.,96.,distanceToEye);
      c*=(.78+ft*2.9+(h-.5)*.17*f)*(1.-l*.34);
    }else c*=.45+ft*7.7;
    ground=true;
    break;
  }
  case 5: case 6: case 21: case 40: case 41: case 66: case 78: case 114: case 120: {
    vec2 q=fract(uv),bay=floor(uv);
    float floorSeed=bay.y;
    // Bay UVs and facade identity are fixed on the mesh. Only
    // reflections and parallax should respond to camera motion.
    float r=hash(bay+floorSeed*vec2(13.87,3.7)+vWindowSide);
    float lit=step(.57,r);
    float frame=lineGrid(uv,k==5?vec2(.015,.023):vec2(.017,.026));
    if(k==5){
      frame=max(frame,lineGrid(vec2(uv.x*3.,uv.y),vec2(.018,.005)));
      frame=max(frame,lineGrid(vec2(uv.x,uv.y-.73),vec2(.01,.013)));
    }
    if(k==40||k==41||k==78||k==114||k==120)frame=0.;
    float drawn=0.;
    vec3 inner=windowRoom(q,eye,normalW,r,drawn);
    if(k!=5)inner=inner*.42+vec3(.008,.025,.066);
    vec3 refl=reflect(-eye,normalW);
    refl.y+=sin((bay.x+1.)*1.47+floorSeed)*.008;
    vec3 sky=skyReflection(normalize(vec3(refl.x,abs(refl.y)*.82+.092,refl.z)));
    vec3 outside=campusGlass(refl,normalW,sky,distanceToEye);
    float fr=pow(1.-abs(dot(normalW,eye)),2.);
    float sp=pow(max(0.,dot(refl,uSun)),360.);
    float panel=.92+.08*hash(bay);
    c=c*(.214+r*.138)+inner*(k==5?.47:.31);
    spec=outside*vec3(.42,.66,.87)*(.5+fr*.51)*panel*(1.-drawn*.38)+sp*.79;
    spec+=vec3(1.,.684,.327)*lit*(.31+.47*q.y+inner.r)*(.045*uEvening+.61*uNight);
    if(k==66){
      // The rotunda uses silvery solar-control glass. The first band
      // is screened from the outside, above it the glazing reflects sky.
      float low=1.-smoothstep(4.81,5.47,vWorld.y);
      c=mix(c*vec3(.99,1.04,1.04),vec3(.278,.317,.338),low*.794);
      spec=mix(outside*vec3(.646,.731,.813)*(.522+fr*.432)*panel+sp*.8,
        spec*vec3(1.039,.917,.83),.32)*(1.-low*.511);
      spec+=vec3(.347,.728,1.)*step(.923,r)*(.19+.268*q.y)*(.375*uEvening+uNight);
    }
    if(k==78){
      // Continuous reflected sky, broken only by the modelled mullions.
      // Cooler upper lights give way to deeper, bronze shop glazing below.
      float upper=smoothstep(2.6,9.,vWorld.y);
      vec3 tinted=mix(vec3(.468,.514,.551),vec3(.612,.781,.984),upper);
      c=base.rgb*mix(.234,.387,upper)*(.86+.21*r)+inner*.164;
      spec=outside*tinted*(.52+fr*.392)*panel+sp*.81;
      spec+=vec3(1.,.792,.497)*lit*(.32+.53*q.y+inner.r)*(.164*uEvening+.86*uNight);
    }
    if(k==120){
      // Backlit privacy glass on the second canteen. Frost scatters the
      // light; the narrow clear band still reflects the opposite trees.
      float u=min(q.x,1.-q.x),v=min(q.y,1.-q.y);
      float lip=smoothstep(.003,.074,min(u,v*2.95));
      float pebble=texture2D(uRoad,st*1.447).g;
      float mist=grainNoise(st*1.852+pebble*.716);
      float lower=smoothstep(.028,.617,q.y);
      float halo=(.52+.212*lower+.061*mist+.583*pebble+.053*r)*(.828+.172*lip);
      vec3 silver=vec3(.847,.904,.913);
      c=base.rgb*(.113+.053*pebble);
      spec=outside*silver*(.331+.311*fr)+vec3(.981,.96,.912)*halo*(.25+.39*uEvening+.464*uNight);
      spec+=sp*.54;
      spec*=1.-.076*lineGrid(vec2(.5,q.y*2.347+.198),vec2(0.,.007));
    }
    if(k==114){
      // Pleated curtains hang behind the silver sash frames. Vary both
      // the opening and the fall of the folds from window to window.
      float cover=hash(bay+vec2(12.74,7.28));
      float gap=mix(.063,.31,cover*cover);
      float centre=.32+.37*r+.023*sin(4.9*q.y+r*6.);
      float fabric=smoothstep(gap,gap+.014,abs(q.x-centre));
      float waves=13.*q.x+sin(1.72*q.y+r*4.)*.093+cover*.75;
      float creases=(.14*sin(waves*6.2832)+.08*cos(waves*12.5664))*(1.-smoothstep(.14,.56,fwidth(waves)));
      float warmth=.71+.12*cover+.086*q.y+creases;
      vec3 sheer=base.rgb*warmth*(.53+.17*r)*(.84+.16*smoothstep(.0,.16,min(q.y,1.-q.y)));
      c=mix(c*.56,sheer,fabric);
      spec=mix(spec*.715,outside*vec3(.221,.239,.312)+sp*.61+vec3(.94,.656,.402)*lit*warmth*(.096*uEvening+.67*uNight),fabric);
    }
    if((k==78||k==5)&&pos.x< -22.&&pos.x> -211.&&pos.y< -23.&&pos.y> -355.){
      float roomKey=hash(floor(bay*vec2(.5,1.))+vWindowSide*vec2(1.23,1.61));
      float closed=step(.613,roomKey);
      float lightUp=step(.361,max(roomKey,r*.512));
      float wave=(q.x*12.+q.y*.163)*6.2832;
      float ripple=(.169*sin(wave)+.078*cos(wave*2.))*(1.-smoothstep(1.63,6.14,fwidth(wave)));
      float drawnPanel=closed*smoothstep(.015,.081,abs(q.x-.38-r*.334));
      vec3 lamp=mix(vec3(.989,.929,.741),vec3(.924,.968,1.),r);
      vec3 roomTone=mix(lamp,vec3(.273,.301,.848)*(.67+ripple),drawnPanel);
      vec3 windows=outside*vec3(.342,.426,.61)*(.57+fr*.263)+sp*.78;
      windows+=roomTone*lightUp*(.132+.373*q.y+inner.r)*(.187*uEvening+.817*uNight);
      spec=mix(spec,windows,smoothstep(.032,.71,uEvening+uNight));
    }
    if(k==21){c*=.43;spec*=.58;}
    if(k==41){
      c=vec3(.018,.063,.071);
      spec=outside*vec3(.67,.82,.99)*.91+sp*.72;
      base.a=.184+.45*fr;
      // The dark exercise hall at 3 faces the lit north wing of 2.
      // Reflect that single architectural plane at the actual separation,
      // independent of the city ray budget and of the individual glass UVs.
      if(abs(pos.y+209.564)<.023&&abs(pos.x+107.56)<9.03&&eye.z>.26&&uNight>.001){
        vec2 hit=vWorld.xy+vec2(-eye.x,-eye.y)*(50.558/eye.z);
        vec2 floorUV=(hit-vec2(-128.5,.497))/vec2(4.201,4.126);
        vec2 s=abs(fract(floorUV)-.5);
        float inside=smoothstep(0.,.74,min(hit.y,21.1-hit.y))*smoothstep(0.,2.,min(hit.x+131.,-84.-hit.x));
        float panel=(1.-smoothstep(.383,.425,s.x))*(1.-smoothstep(.288,.344,s.y));
        float bar=1.-.62*(1.-smoothstep(.004,.027,abs(fract(floorUV.x*4.)-.5)));
        float tint=hash(floor(floorUV)+.719);
        vec3 glow=mix(vec3(.52,.49,1.03),vec3(.98,.991,.923),smoothstep(.31,.51,tint));
        float intensity=inside*uNight*smoothstep(.26,.64,eye.z);
        spec+=glow*intensity*panel*bar*(.061+.706*smoothstep(.176,.223,tint));
        base.a+=.129*intensity;
      }
      // The lit lecture room is seen through high windows at a glancing
      // angle from the cycle lane. Keep the light neutral over the desks.
      if(abs(pos.y+186.048)<.176&&abs(pos.x+59.2)<8.17&&eye.z<0.){
        base.a=.106+.201*fr;
        spec+=vec3(.78,.806,.767)*uNight;
      }
      // View-dependent reflections in the outside face of the shops.
      // Intersect the reflected ray with the actual ceiling field, using
      // the strips above the parcel bay and the individual downlights.
      if(vKind>122.5&&vKind<124.5){
        vec2 paneUV=min(q,1.-q);
        float rubber=1.-smoothstep(.001,.014,min(paneUV.x,paneUV.y*2.7));
        float up=smoothstep(.021,.251,refl.y);
        float len=clamp((4.494-vWorld.y)/max(.014,refl.y),0.,13.3);
        vec2 top=(pos+refl.xz*len-uShopBounds.xy)/uShopBounds.zw;
        vec4 fill=shopSample(clamp(top*vec2(.5,1.),vec2(.001),vec2(.499,.999)));
        float dust=texture2D(uRoad,st*.76).g;
        float fall=1.-smoothstep(.532,.828,vWorld.y-.23*grainNoise(st*6.7));
        float side=pow(max(0.,1.-abs(dot(eye,normalW))),3.);
        float smear=smoothstep(.596,.843,grainNoise(st*vec2(11.6,1.322)+dust*.711));
        float head=up*(1.-smoothstep(9.,12.,len));
        vec3 glint=fill.rgb*head*(.39+.438*side);
        glint+=vec3(.794,.916,1.02)*smoothstep(.089,.135,fill.a)*head*.521;
        spec+=glint*(.28+.764*uEvening)+vec3(.032,.039,.046)*smear*side;
        c=mix(c,vec3(.157,.154,.116),fall*(.431+dust));
        base.a=.108+.423*fr+.17*fall+.029*smear;
        if(vKind>123.5){
          float rib=lineGrid(vec2(vUV.x,.5),vec2(.025,.004));
          float crinkle=grainNoise(st*vec2(21.6,1.6));
          float gleam=pow(max(0.,sin(16.62*vUV.x+crinkle*.827)),7.);
          base.a=.29+.244*fr+.094*smear+.151*rib;
          c=vec3(.303,.327,.316)*(.682+crinkle*.446);
          spec+=vec3(.592,.654,.673)*(.074+.247*gleam+.26*rib);
        }else{
          base.a=mix(base.a,.79,rubber);
          spec*=1.-.883*rubber;
        }
      }
      // Tinted polycarbonate roofs retain the colour of the sheets when
      // viewed against bright sky. Shop windows keep the clear finish.
      if(abs(vKind-81.)<.5){
        c=base.rgb*.766;
        spec=outside*vec3(.14,.74,.54)*.77+sp*.86;
        base.a=.548+.322*fr;
      }
    }
    vec3 metal=k==5?vec3(.19,.222,.234):vec3(.037,.063,.08);
    c=mix(c,metal,frame);
    spec*=1.-frame;
    ao=.78+.22*smoothstep(0.,.14,min(q.y,1.-q.y));
    break;
  }
  case 64: {
    // Mineral speckling, moss and a dark tidal mark on the exposed banks.
    vec2 loc=vec2(pos.x+.683*pos.y,vWorld.y-.076*pos.y);
    float fleck=texture2D(uRoad,loc*1.97).g;
    float strata=texture2D(uGrass,loc*vec2(.946,.54)).r;
    float lime=texture2D(uWall,loc*.514).g;
    float tide=1.-smoothstep(-1.21,-1.022,vWorld.y+lime*.322-.11*strata);
    c*=.526+fleck*3.94+lime*.961+strata*.763;
    c=mix(c,c*vec3(.374,.46,.414),tide);
    ao*=.68+.31*smoothstep(-1.33,-.27,vWorld.y);
    spec+=tide*vec3(.025,.038,.041)*(.85-uNight*.69);
    break;
  }
  case 44: case 65: {
    // Granitic inclusions and iron staining follow the strata without a
    // projection seam at the irregular shoulders of the inscription stones.
    vec2 uv0=vec2(pos.x+.713*pos.y+.164*vWorld.y,vWorld.y+.117*pos.y);
    vec2 uv1=vec2(pos.y-.67*pos.x,vWorld.y+.13*pos.x);
    if(k==44&&abs(normalW.y)>.75){
      // Horizontal treads need a full-rank projection. The vein direction
      // of a vertical stone stretches across an entire landing otherwise.
      uv0=vec2(.822*pos.x+.57*pos.y,.822*pos.y-.57*pos.x);
      uv1=vec2(.744*pos.y-.668*pos.x,.744*pos.x+.668*pos.y);
    }
    float lump=.58*texture2D(uGrass,uv0*.41).g+1.37*texture2D(uRoad,uv1*.26).g;
    float ore=texture2D(uRoad,uv1*.41).r;
    float fleck=texture2D(uRoad,uv0*2.46).r;
    float vein=texture2D(uBark,uv0*vec2(.63,.214)+lump*.194).g*.62+.68*texture2D(uGrass,uv1*.41).g;
    float moss=texture2D(uGrass,uv1*.65).g;
    float chips=1.-smoothstep(.019,.032,fleck);
    float quartz=smoothstep(.131,.23,fleck);
    vec3 color=mix(c*vec3(.61,.53,.47),c*vec3(1.48,1.28,1.21),smoothstep(.077,.323,lump+.246*vein+.39*ore));
    c=mix(color,vec3(.364,.343,.321),smoothstep(.087,.153,ore+.31*vein)*.42);
    c*=.347+4.46*fleck+1.07*vein+1.346*ore;
    c*=1.-.29*(1.-smoothstep(.082,.159,vein));
    c=mix(c,vec3(.573,.513,.403),quartz*.78);
    c*=1.-.61*chips;
    if(k==65){
      float x=uv.x-.067*uv.y+.096*grainNoise(uv*vec2(1.41,.69));
      float wash=grainNoise(vec2(x*3.14,.44*uv.y));
      float seams=grainNoise(vec2(x*11.7,.53*uv.y));
      float dust=grainNoise(uv*vec2(55.,17.));
      float stains=1.-smoothstep(.142,.595,wash*.583+seams*.417);
      float rain=(.653-.29*normalW.y)*(1.-smoothstep(.047,.153,seams));
      float stain=clamp(.537*stains+rain*.513+.116*(1.-dust),0.,.72);
      c*=1.047-.216*stain;
      c=mix(c,c*vec3(.313,.386,.459),stain);
      c*=.86+.243*dust+.129*seams;
      c*=mix(vec3(.592,.515,.394),vec3(1.),smoothstep(-.02,.485,uv.y-.173*wash));
    }
    // A polished entrance ramp and sawn treads have no moss in their joints.
    float wallGrowth=k==65?1.:1.-smoothstep(.46,.82,abs(normalW.y));
    c=mix(c,vec3(.071,.109,.048),.77*wallGrowth*(1.-smoothstep(.014,.14,vWorld.y-.453*moss)));
    ao*=.53+.47*smoothstep(0.,.52,vWorld.y);
    spec+=pow(max(0.,dot(reflect(-eye,normalW),uSun)),88.)*quartz*.391*(1.-uNight);
    break;
  }
  case 122: {
    // Small glazed wall tiles under the shop arcade. A common head
    // joint across separate lintels, piers and infills, with darker
    // grout under the drip edge and fine mineral marks above the skirting.
    vec2 cell=vec2(st.x*9.57,(st.y-.706)*9.54);
    float nearFade=1.-smoothstep(9.,34.,distanceToEye);
    float joint=lineGrid(cell,vec2(.019,.02));
    float shoulder=lineGrid(cell,vec2(.036));
    vec2 id=floor(cell);
    float firing=hash(id),repair=hash(floor(id*vec2(.29,.24)));
    vec2 stone=texture2D(uWall,st*vec2(.386,.337)).rg;
    float scratch=grainNoise(st*vec2(26.7,5.32));
    float surfaceDirt=grainNoise(st*vec2(4.222,1.167)+stone.x*.11);
    float low=1.-smoothstep(.43,1.684,st.y-.49*surfaceDirt);
    float run=smoothstep(.63,.929,grainNoise(st*vec2(11.3,.992)+.057*scratch));
    float film=(.42+.58*surfaceDirt)*smoothstep(.36,.91,surfaceDirt+.218*scratch);
    float grit=low*(film*.462+run*.31+.217*shoulder);
    float chips=smoothstep(.786,.987,scratch+.303*surfaceDirt)*shoulder;
    vec3 ceramic=c*(.846+.485*stone.g+.128*(firing-.5)*nearFade);
    ceramic*=mix(vec3(1.),vec3(.916,.953,.997),step(.922,repair)*.67);
    ceramic=mix(ceramic,ceramic*vec3(.41,.44,.262),grit);
    float seam=mix(.387,.527,surfaceDirt)+.071*low;
    c=ceramic*(1.-nearFade*min(.682,joint*seam+chips*.234+shoulder*.081));
    float rim=max(0.,shoulder-joint);
    float polish=pow(1.-abs(dot(eye,normalW)),2.7);
    spec+=vec3(.93,.94,.906)*(.037+.14*polish)*rim*nearFade;
    spec+=vec3(.049,.063,.093)*polish*(1.-joint)*(.68+.32*firing);
    ao*=1.-.291*low*(.626+.374*surfaceDirt);
    break;
  }
  case 43: {
    vec2 tile=st/vec2(.144,.145);
    float edge=lineGrid(tile,vec2(.029));
    float grain=texture2D(uWall,st*.31).g;
    float visible=1.-smoothstep(16.,63.,distanceToEye);
    c*=.84+.54*grain+visible*(hash(floor(tile))*.124-.071);
    c*=1.-.57*edge*visible;
    spec+=pow(max(0.,dot(reflect(-eye,normalW),uSun)),54.)*.21*(1.-uNight);
    break;
  }
  case 42: {
    vec2 tile=st/vec2(1.429,.572);
    float edge=abs(fract(tile.y+.5)-.5);
    float seam=1.-smoothstep(.008,.012+fwidth(tile.y)*.54,edge);
    float grain=texture2D(uRoad,st*.64).r;
    float striae=texture2D(uWall,st*vec2(.243,1.71)).r;
    c*=(.681+.57*striae+grain*2.41+.078*hash(floor(tile)));
    c*=1.-.23*lineGrid(tile,vec2(.005,.01))-.38*seam*(1.-smoothstep(32.,90.,distanceToEye));
    ao*=.76+.24*smoothstep(0.,.8,vWorld.y);
    break;
  }
  case 35: {
    vec2 q=uv-.5;
    float d=length(q);
    float outside=smoothstep(.465,.488,d);
    float ring=abs(fract(d*23.2)-.5);
    float ribs=abs(sin(atan(q.y,q.x)*6.))*d;
    float grate=max(1.-smoothstep(.099,.201,ring),1.-smoothstep(.007,.014,ribs));
    float fan=smoothstep(.1,.17,d)*(1.-smoothstep(.4,.49,d))*.5*(1.+sin(atan(q.y,q.x)*4.+d*8.));
    vec3 dark=vec3(.039,.051,.061)+fan*.094;
    dark=mix(dark,vec3(.372,.416,.411),.71*grate);
    c=mix(dark,c,outside);
    c=mix(c,vec3(.4,.452,.462),1.-smoothstep(.089,.123,d));
    break;
  }
  case 88: {
    // Mineral bloom on the aged casting. The long streaks continue around
    // the relief, with fine oxides concentrated at the lower edges.
    vec2 surface=vec2(dot(vWorld.xz,vec2(.81,.59)),vWorld.y);
    vec2 q=mix(surface,vWorld.xz,step(.692,abs(normalW.y)));
    float scale=texture2D(uGrass,q/.317).r;
    float streak=grainNoise(q*vec2(42.3,7.6));
    float streaks=grainNoise(q*vec2(174.,29.)+streak*.32);
    float patina=smoothstep(.23,.78,.36*grainNoise(q*6.11)+.4*streak+.19*streaks+.65*scale);
    float pitting=texture2D(uRoad,q/.224).g;
    c*=mix(vec3(.41,.383,.351),vec3(1.289,1.367,1.423),patina);
    c*=.423+pitting*2.787+.349*streaks+scale*.537;
    vec3 r=reflect(-eye,normalW);
    spec=(skyReflection(r)*vec3(.103,.137,.181)*(.938-.538*patina)+
      pow(max(0.,dot(uSun,r)),33.)*vec3(.309,.24,.167))*(1.-.83*uNight);
    break;
  }
  case 99: {
    vec3 r=reflect(-eye,normalW);
    float oxide=grainNoise(vec2(dot(pos,vec2(.734,.681)),vWorld.y)*vec2(82.1,35.));
    float dust=texture2D(uRoad,st*6.77).r;
    float rim=pow(1.-abs(dot(normalW,eye)),3.);
    c*=.594+.631*oxide+2.713*dust;
    spec=(skyReflection(r)*(.044+.134*rim)*(.687+.413*oxide)+
      .91*pow(max(0.,dot(uSun,r)),161.))*(1.-.924*uNight);
    break;
  }
  case 90: {
    // Blue geotextile, with longitudinal overlaps and individual strands
    // resolving at the kerb. Soil shows through along the folds.
    float a=uv.y*.874+uv.x*.074;
    float fold=sin(5.803*a+1.863*sin(.607*uv.x+.451*uv.y)+grainNoise(uv*1.1));
    float lap=abs(fract((a+.063*fold)*.245)-.5);
    float dust=grainNoise(uv*vec2(.38,.317));
    float pad=texture2D(uRoad,uv/2.477).r;
    vec2 warp=vec2(uv.x+.036*fold,a+.024*sin(uv.x*3.297));
    c*=.755+.452*dust+1.743*pad+ .085*fold;
    c*=1.-.37*(1.-smoothstep(.001,.021,lap));
    c*=1.-lineGrid(warp*vec2(29.,33.),vec2(.174))*.42;
    c=mix(c,vec3(.134,.115,.069),smoothstep(.642,.921,dust-.136*fold)*.473);
    c*=.823+.177*smoothstep(0.,.962,uv.x);
    ground=true;
    break;
  }
  case 89: {
    vec3 r=reflect(-eye,normalW);
    float fleck=texture2D(uRoad,st*2.529).g;
    float deep=texture2D(uWall,st*1.737).r;
    vec3 sky=skyReflection(normalize(vec3(r.x,abs(r.y),r.z)));
    c*=.724+fleck*2.903+.217*deep;
    float sheen=.118+.31*pow(1.-abs(dot(eye,normalW)),2.);
    vec3 gloss=campusGlass(r,normalW,sky,distanceToEye);
    if(distanceToEye<12.8){
      // Reflection of the four actual feet over the horizontal stone and
      // of the visitor at the polished face. Both move with the sightline.
      vec3 delta=uPlayer-vWorld;
      float t=dot(delta.xz,r.xz)/max(dot(r.xz,r.xz),.005);
      vec3 crossAt=r*t-delta;
      float spread=.026*max(t-.2,0.);
      float width=.168+.109*smoothstep(.52,1.26,crossAt.y);
      float body=1.-smoothstep(max(.017,width-.076-spread),width+.076+spread,length(crossAt.xz));
      body*=smoothstep(.03,.18,crossAt.y)*(1.-smoothstep(1.36,1.55+spread,crossAt.y));
      float head=1.-smoothstep(.056,.175+spread,distance(crossAt,vec3(0.,1.577,0.)));
      if(t>.08){
        float visitor=max(body,head)*(1.-smoothstep(1.6,9.,t))*.736;
        gloss*=1.-.918*visitor;c*=1.-.115*visitor;
      }
      if(normalW.y>.7){
        vec3 start=vWorld-vec3(0.,1.141,-39.932);
        for(int i=0;i<4;i++){
          vec2 off=start.xz-vec2(i<2?-.622:.622,i%2==0?-.406:.406);
          float along=-dot(off,r.xz)/max(.001,dot(r.xz,r.xz));
          float height=r.y*along;
          float leg=1.-smoothstep(.103,.152,length(off+r.xz*along));
          if(along>.0&&height<.724){
            c*=1.-.213*leg;gloss=mix(gloss,vec3(.107,.143,.156),.86*leg);
          }
        }
      }
    }
    spec=(gloss*sheen+pow(max(0.,dot(uSun,r)),147.)*.36)*(1.-.78*uNight);
    break;
  }
  case 49: {
    float oxide=texture2D(uWall,st*.37).r+texture2D(uGrass,st*1.94).g;
    c=mix(c*vec3(1.51,1.,.59),c*vec3(.69,1.06,1.16),smoothstep(.31,.61,oxide));
    vec3 refl=reflect(-eye,normalW);
    float glint=pow(max(0.,dot(refl,uSun)),46.);
    spec=(vec3(.34,.228,.117)*glint+c*(.25+.53*skyReflection(refl)))*(1.-.89*uNight);
    break;
  }
  case 56: case 57: case 98: case 104: {
    // Clearcoat over painted bodywork, deep tinted safety glass. Vehicles
    // share the sky and street reflections, without lit apartment interiors.
    vec3 r=reflect(-eye,normalW);
    float f=pow(1.-clamp(abs(dot(eye,normalW)),0.,1.),3.);
    float spot=pow(max(0.,dot(r,uSun)),196.);
    vec3 sky=skyReflection(r);
    vec3 world=campusGlass(r,normalW,sky,distanceToEye);
    if(k==104){
      // Laminated city-bus glass. Handrails and seat backs are seen
      // behind the reflected street at slightly different depths.
      vec3 side=normalize(vec3(normalW.z,0.,-normalW.x)+vec3(.0001,0.,0.));
      vec2 shift=vec2(dot(-eye,side),-eye.y)/max(.31,abs(dot(eye,normalW)));
      vec2 inside=uv+shift*.293;
      vec2 beyond=uv+shift*.871;
      float pole=1.-smoothstep(.007,.021,abs(fract(inside.x+.172)-.5));
      float rail=1.-smoothstep(.005,.014,abs(inside.y-.854));
      float sill=1.-smoothstep(.29,.325,beyond.y);
      float seat=step(abs(fract(inside.x*2.166)-.5),.319)*(1.-smoothstep(.103,.223,inside.y));
      c=mix(vec3(.01,.013,.021),vec3(.072,.089,.119),1.-sill);
      c=mix(c,vec3(.043,.069,.107),seat);
      c=mix(c,vec3(.196,.134,.048),.568*max(pole,rail));
      c*=.513+.413*uNight;
      spec=world*vec3(.51,.608,.734)*(.166+f*.542)+spot*.731;
      spec+=uNight*(c*.716+vec3(.366,.337,.192)*rail);
    }else if(k==57){
      c*=.206;
      spec=world*vec3(.582,.735,.833)*(.364+f*.513)+spot*.684;
    }else if(k==98){
      // Tinted automotive clear coat. The lower rocker reflects pavement
      // and the shoulder rolls through the reflected tree line into sky.
      float skyward=max(0.,normalW.y);
      float ambient=smoothstep(-.391,.429,r.y);
      float bounce=(1.-ambient)*(1.-uNight);
      float trim=1.-smoothstep(.187,.517,vWorld.y);
      c*=.818+.156*skyward-.236*trim;
      float gloss=1.-smoothstep(.018,.446,dot(c,vec3(.21,.69,.1)));
      vec3 reflected=world+sky*.146*ambient+vec3(.047,.041,.039)*bounce;
      float edge=pow(1.-clamp(abs(dot(eye,normalW)),0.,1.),4.);
      spec=reflected*(.083+.086*gloss+.416*edge)+spot*.898;
      spec+=pow(max(0.,dot(r,uSun)),22.)*.076*(1.-uNight);
      spec*=1.-.319*trim;
    }else{
      spec=world*(.071+f*.29)+spot*.87;
      spec+=c*.057*(1.-uNight);
    }
    break;
  }
  case 71: {
    // Staggered punched aluminium in front of a dark service cavity.
    // Converge to the average open area when holes become sub-pixel.
    vec2 p=uv*vec2(19.5,22.);
    vec2 footprint=fwidth(p);
    p.x+=mod(floor(p.y),2.)*.5;
    float d=length((fract(p)-.5)*vec2(1.,.887));
    float w=.41*max(footprint.x,footprint.y)+.0002;
    float coverage=mix(1.-smoothstep(.305-w,.305+w,d),.329,smoothstep(.064,.413,w));
    float ridge=abs(fract(uv.y*5.)-.5);
    float fold=1.-smoothstep(.379,.498,ridge);
    c*=mix(.875,.998,fold)*mix(1.036,.147,coverage);
    float edge=pow(1.-abs(dot(eye,normalW)),2.);
    spec=(c*.31+vec3(.042,.051,.073))*edge+uSun.y*vec3(.012);
    spec*=1.-.92*uNight;
    break;
  }
  case 36: {
    float f=pow(1.-abs(dot(eye,normalW)),2.);
    spec=(c*.13+vec3(.04,.06,.077))*f+pow(max(0.,dot(reflect(-eye,normalW),uSun)),59.)*.46;
    spec*=1.-.86*uNight;
    c*=.93+.25*texture2D(uWall,st*2.).g;
    break;
  }
  case 37: case 38: case 39: {
    float noise=texture2D(uWall,st*1.1).g;
    c*=.84+noise*.7;
    if(k==38)c*=.6+.44*lineGrid(uv,vec2(.016,.14));
    if(k==39){
      float weave=(pos.x+pos.y)*103.;
      c*=.962+.035*cos(weave)*(1.-smoothstep(.65,2.81,fwidth(weave)));
    }
    break;
  }
  #endif
  case 26: {
    branchGain=.73;
    vec3 bark=texture2D(uBark,uv*vec2(.35,.36)).rgb;
    float chip=texture2D(uBark,uv*vec2(.75,.91)).g;
    float edge=1.29+(chip-.23)*.22+(bark.g-.2)*.31;
    vec3 chalk=vec3(.826,.821,.766)*(.47+.82*bark.g+.68*chip);
    float worn=smoothstep(edge-.016,edge+.013,uv.y);
    c=mix(chalk,c*(.33+bark*3.),worn);
    if(distanceToEye<26.){
      // Split ridges, older scaly plates and bare cracks through the coat.
      float bend=grainNoise(uv*vec2(7.3,4.9))+.51*chip;
      float ridge=grainNoise(uv*vec2(41.2,7.4)+vec2(1.1,-.31)*bend);
      float line=grainNoise(uv*vec2(113.,18.)+vec2(1.376,-.23)*(bend+.26*ridge));
      float crack=1.-smoothstep(.184,.342,.71*ridge+.361*line);
      float soil=1.-smoothstep(.24,.521,uv.y+.135*bend-.13*line);
      float fade=1.-smoothstep(11.,26.,distanceToEye);
      vec3 fibres=vec3(.987,.998,1.014)*(.827+.33*line+.295*(ridge-.449));
      c*=mix(vec3(1.),fibres*(1.-.45*crack),fade);
      c=mix(c,c*vec3(.346,.257,.163),fade*(1.-worn)*(.621*soil+.47*crack));
    }
    ao*=.56+.44*smoothstep(.24,.95,uv.y);
    break;
  }
  case 72: {
    branchGain=.73;
    // Poplars on the uphill side have deeply furrowed bark. Follow the
    // length of each trunk, letting the lime settle into its older cracks.
    vec2 t=uv*vec2(1.69,.58);
    float broad=texture2D(uBark,t).g;
    float grain=texture2D(uBark,t*vec2(2.376,1.16)).r;
    float bend=grainNoise(uv*vec2(8.97,3.53));
    float ridge=grainNoise(uv*vec2(43.79,6.814)+vec2(.62*bend+.78*grain,0.));
    float splinter=grainNoise(uv*vec2(101.417,13.427)+bend*.574);
    float fissure=1.-smoothstep(.291,.407,.726*ridge+.206*splinter+.127*grain);
    float coat=1.-smoothstep(1.477,1.524,uv.y-.086*bend+.132*grain);
    float detail=1.-smoothstep(17.,46.,distanceToEye);
    vec3 trunk=c*vec3(.894,.927,.985)*(.266+1.79*broad+.527*ridge+grain*.568);
    c=mix(trunk,vec3(.887,.854,.798)*(.687+.899*broad+.242*ridge),coat);
    c*=1.+detail*((splinter-.5)*.51-(.484-coat*.13)*fissure);
    ao*=.53+.47*smoothstep(.209,.937,uv.y);
    break;
  }
  case 60: {
    branchGain=.936;
    // Exfoliating plates of a London plane, above its whitewashed base.
    float m=texture2D(uGrass,uv*vec2(.83,.65)).r;
    float k0=texture2D(uBark,uv*vec2(.95,.51)).g;
    float grain=texture2D(uWall,uv*vec2(1.87,1.08)).g;
    vec2 p=uv*vec2(4.81,3.16)+k0*.18;
    float patches=.56*grainNoise(p)+.31*grainNoise(2.91*p)+.12*grainNoise(p*7.1)+.21*(grain-.2);
    vec3 plate=mix(vec3(.29,.27,.16),vec3(.43,.446,.35),smoothstep(.327,.347,patches));
    plate=mix(plate,vec3(.772,.713,.628),smoothstep(.41,.428,patches));
    plate=mix(plate,vec3(1.109,1.093,1.012),smoothstep(.507,.52,patches));
    c*=plate*(.74+.55*k0+.59*grain+.105*m);
    ao*=.82+.18*smoothstep(.1,3.3,vWorld.y);
    break;
  }
  #ifndef PLANT_PASS
  case 68: {
    vec2 p=vec2(pos.y+.42*pos.x,vWorld.y-.16*pos.x);
    float rough=texture2D(uWall,p*1.186).g;
    float stain=grainNoise(vec2(pos.x*6.73+pos.y*15.,vWorld.y*.972+rough*.368));
    float spots=grainNoise(p*32.72);
    // Flecks break up the enamel. A broader rust halo and vertical
    // run-off replace the flat triangular patches on the rib ends.
    float dry=1.-smoothstep(.143,3.181,vWorld.y);
    float chip=.563*spots+.298*stain+.139*rough;
    float rust=1.-smoothstep(.144,.258,chip);
    float oxide=1.-smoothstep(.186,.492,chip);
    float drip=1.-smoothstep(.096,.318,.732*stain+.268*rough);
    c*=.858+.463*rough+.096*stain;
    c=mix(c,vec3(.407,.204,.069),dry*(.23*drip+.324*oxide));
    c=mix(c,vec3(.174,.078,.022),dry*rust);
    ao*=.63+.37*smoothstep(-.13,.79,vWorld.y);
    break;
  }
  case 69: {
    spec=c*vec3(1.51,1.17,.721)*(.036+3.68*uEvening+.612*uNight);
    break;
  }
  case 61: {
    vec2 p=uv*vec2(24.,6.9);
    float d=length(fract(p)-.5);
    float fade=smoothstep(.33,1.18,max(fwidth(p.x),fwidth(p.y)));
    float hole=mix(1.-smoothstep(.208,.278,d),.17,fade);
    float lit=.055+.945*smoothstep(.067,.648,uEvening+uNight);
    c*=1.-.38*hole;
    spec+=vec3(2.77,2.487,1.94)*hole*lit;
    break;
  }
  #endif
  case 62: {
    float b=texture2D(uBark,uv*vec2(1.5,.87)).g;
    float thread=texture2D(uBark,uv*vec2(6.,1.09)).r;
    c*=.283+b*1.85+thread*1.51;
    c*=mix(vec3(.71,.76,.58),vec3(1.),smoothstep(.151,.21,b));
    break;
  }
  case 17: {
    branchGain=.936;
    vec3 bark=texture2D(uBark,uv*vec2(.44,.34)).rgb;
    c*=.24+bark*3.5;
    if(distanceToEye<18.){
      float scale=grainNoise(uv*vec2(6.12,4.8));
      float grain=grainNoise(uv*vec2(37.7,9.1)+vec2(.886,.173)*(scale+bark.r));
      float cracks=1.-smoothstep(.183,.321,grain+.26*bark.g);
      c*=1.+(.291*(grain-.5)-.381*cracks)*(1.-smoothstep(7.,18.,distanceToEye));
    }
    break;
  }
  #ifndef PLANT_PASS
  case 7: {
    vec2 grain=st*vec2(.136,1.84);
    grain.y+=texture2D(uWall,st*vec2(.46,1.31)).r*.067+sin(st.x*1.7+st.y*.62)*.018;
    float phase=grain.y*68.+7.5*texture2D(uWall,grain*.993).g+sin(grain.x*14.+sin(grain.y*2.));
    float band=(sin(phase)+.33*sin(phase*2.51))*(1.-smoothstep(.67,2.25,fwidth(phase)));
    float fine=texture2D(uWall,grain).r;
    c*=.861+fine*.51+.026*band*(1.-smoothstep(3.,14.,distanceToEye));
    spec+=vec3(.043,.035,.026)*pow(max(0.,dot(reflect(-eye,normalW),uSun)),33.)*(1.-.89*uNight);
    break;
  }
  case 8: case 16: case 45: case 100: {
    vec4 t=texture2D(uLetters,uv);
    // Reuse the original shield at full detail, in the local coordinates
    // of the wind-deformed flags and the pleated theatre hangings.
    if(k==16||k==100){
      for(int j=0;j<5;j++){
        vec4 bounds=uCloth[j];
        vec2 q=(uv-bounds.xy)/bounds.zw;
        if(any(lessThan(q,vec2(-.0001)))||any(greaterThan(q,vec2(1.0001))))continue;
        if(k==16&&gl_FrontFacing){
          q.x=1.-q.x;
          t=texture2D(uLetters,bounds.xy+bounds.zw*q);
        }
        vec2 location=k==16?vec2(69./384.,1.-124./256.):vec2(39.5/196.,1.-33./410.);
        vec2 extent=k==16?vec2(384.,256.)/79.:vec2(5.323,12.885)/.688;
        vec2 f=(q-location)*extent+.5;
        vec2 logoUV=uCrest.xy+f*uCrest.zw;
        if(all(lessThan(abs(f-.5),vec2(.5)))){
          vec4 mark=texture2D(uLetters,logoUV);
          t.rgb=mix(t.rgb,mark.rgb,mark.a);
        }
        break;
      }
    }
    if(t.a<.36) discard;
    c*=t.rgb;
    spec=c*(.14+.29*uNight);
    if(k==45){
      vec3 r=reflect(-eye,normalW);
      spec+=c*(.16+.37*skyReflection(r)+.86*pow(max(0.,dot(r,uSun)),35.));
    }
    break;
  }
  case 48: {
    vec3 ink=texture2D(uLetters,uv).rgb;
    float wear=texture2D(uRoad,st*1.25).r;
    // The painted risers keep their colour longer than the walking
    // faces. Fine chips expose the stone at the edge of each tread.
    float roughness=texture2D(uWall,st*1.17).g;
    float tread=step(.62,abs(normalW.y));
    float chipped=smoothstep(.161,.264,wear+roughness*.268);
    float path=1.-smoothstep(.1,4.22,abs(pos.y-uLibraryZ));
    float rubbed=(.47+.453*path)*(.06+.37*tread);
    c=mix(ink*1.18,vec3(.51,.517,.475),.057+chipped*(.38+rubbed)+.096*tread);
    c*=.812+1.886*wear+.437*roughness;
    ground=true;
    break;
  }
  case 46: {
    vec2 q=fract(uv);
    float ridge=1.-smoothstep(.009,.065,min(q.x,1.-q.x));
    float edge=1.-smoothstep(.005,.083,min(q.y,1.-q.y));
    float n=texture2D(uRoad,st*1.47).g;
    c*=(.79+1.46*n+hash(floor(uv))*.143)*(1.-.33*edge-.22*ridge);
    spec+=pow(max(0.,dot(reflect(-eye,normalW),uSun)),87.)*(.26+.23*ridge)*(1.-uNight);
    break;
  }
  case 47: {
    spec=c*vec3(.92,1.16,1.32)*(.21+.44*uEvening+2.85*uNight);
    break;
  }
  case 105: case 106: {
    if(k==105){
      vec4 t=texture2D(uLetters,uv);
      if(t.a<.35)discard;
      c*=t.rgb;
    }
    spec=c*(.28+.49*uEvening+.61*uNight);
    break;
  }
  case 116: {
    vec4 ink=texture2D(uLetters,uv);
    if(ink.a<.4||ink.g>.45)discard;
    spec=c*(.28+.49*uEvening+.61*uNight);
    break;
  }
  case 107: {
    // A red unlit diffuser switches to a warm golden light at night.
    c=mix(c,vec3(.817,.57,.135),uNight);
    spec=c*(.04+.197*uEvening+.796*uNight);
    break;
  }
  case 115: {
    // Coordinates are shared by the sloping landing and the level slab.
    vec2 grid=(pos+vec2(.016,.21))/.482;
    vec2 tile=floor(grid);
    float joint=lineGrid(grid,vec2(.006));
    float blur=smoothstep(.17,.91,max(fwidth(grid.x),fwidth(grid.y)));
    float square=mix(mod(tile.x+tile.y,2.),.5,blur);
    vec2 marks=texture2D(uRoad,pos*1.64).rg;
    c*=mix(vec3(.288,.509,.101),vec3(.742,.715,.581),square);
    c*=.774+.129*hash(tile)+.452*marks.x+.359*marks.y;
    c*=1.-.352*joint;
    spec+=vec3(.951,.948,.798)*.083*(.147+uNight)*pow(1.-abs(eye.y),2.);
    ground=true;
    break;
  }
  case 108: {
    // Honed square stone with a transverse ochre band every eight rows.
    float seam=lineGrid(uv/.668,vec2(.005));
    float band=lineGrid(vec2(uv.x/5.344,0.5),vec2(.038,0.));
    float grit=texture2D(uRoad,pos*1.24).g;
    float vein=texture2D(uWall,pos*.87).r;
    float ripples=grainNoise(pos*3.7);
    float wear=grainNoise(pos*.66+.19*ripples);
    vec2 p=uv/.668;
    c=mix(c,vec3(.566,.359,.167),.68*band);
    c*=.767+.153*hash(floor(p))+.327*vein+1.287*grit+.058*ripples;
    float closeView=1.-smoothstep(6.,22.,distanceToEye);
    vec2 offset=abs(fract(p+.5)-.5);
    float sides=min(offset.x,offset.y);
    float salt=grainNoise(pos*1.832+vec2(vein*.441,ripples*.317));
    float heel=grainNoise(vec2(uv.x*4.11,uv.y*1.84)+.721*salt);
    float rim=(1.-smoothstep(.004,.026,sides))*(.46+.54*heel);
    float tracks=smoothstep(.544,.911,heel+.249*ripples)*smoothstep(.428,.838,salt+.197*vein);
    float tint=hash(floor(p));
    c*=1.-.473*seam-.162*smoothstep(.641,.939,wear);
    c*=1.-closeView*(.127*tracks+.177*rim+.087*salt);
    c*=mix(vec3(1.),vec3(.937,.931,.852),smoothstep(.613,.89,salt+.218*wear));
    c*=mix(vec3(1.),vec3(.871,.902,.929),step(.916,tint));
    float trim=lineGrid(uv/.668,vec2(.012));
    spec+=vec3(.927,.872,.712)*.075*max(trim-seam,0.)*closeView;
    // Broken highlights from the nearest lit window on the polished slabs.
    float gloss=(.086+.162*smoothstep(.514,.948,wear))*(1.-.19*tracks);
    vec2 ray=eye.xz/max(.149,abs(eye.y));
    vec2 base=pos+vec2(vein,ripples)*.337+vec2(tint-.52,heel-.53)*.114-uShopBounds.xy;
    vec2 stLight=vec2(.5,1.)/uShopBounds.zw;
    vec4 pool=shopSample(clamp((base-ray*2.51)*stLight,vec2(0.),vec2(.499,1.)));
    float bulb=shopSample(clamp((base-ray*4.09)*stLight,vec2(0.),vec2(.499,1.))).a;
    float grazing=pow(1.-abs(eye.y),1.83);
    vec3 sheen=pool.rgb*2.652+vec3(.828,.943,1.09)*bulb*3.764;
    spec+=sheen*gloss*(.157+.841*uEvening)*(1.-seam)*(.38+.78*grazing);
    ground=true;
    break;
  }
  case 109: {
    float t=uv.y*11.35;
    float sharp=1.-smoothstep(.11,.84,fwidth(t));
    float rib=lineGrid(vec2(.5,t),vec2(0.,.057));
    c*=.962-.337*rib+.123*sin(t*6.283)*sharp;
    spec+=c*(.015+.115*pow(max(0.,sin(t*6.283)),7.)*sharp);
    break;
  }
  case 121: {
    // Stitched diamonds follow the drape, including the turned sides.
    vec2 p=vec2(uv.x+uv.y,uv.y-uv.x)*6.73;
    vec2 dist=abs(fract(p)-.5);
    float puff=(1.-dist.x*dist.x*3.9)*(1.-dist.y*dist.y*3.9);
    float seam=lineGrid(p,vec2(.021));
    if(c.r<.14){
      vec2 cell=uv*6.24;
      cell.x+=.5*floor(cell.y);
      float seed=hash(floor(cell));
      vec2 d=fract(cell)-.5;
      d.x+=d.y*(seed-.5);
      float edge=length(vec2(d.x,d.y*1.42))-.168-.051*cos(3.*atan(d.y,d.x+.00001));
      float feather=.013+fwidth(edge)*.44;
      float flower=(1.-smoothstep(-feather,feather,edge))*smoothstep(.13,.37,seed);
      c=mix(c,mix(vec3(.79,.694,.55),vec3(.791,.412,.431),step(.852,seed)),flower);
    }
    c*=.866+.112*puff-.338*seam+.084*grainNoise(uv*151.);
    spec+=vec3(.026)*(.14+puff)*pow(1.-abs(dot(eye,normalW)),3.);
    break;
  }
  case 110: case 118: {
    float pitch=k==110?.914:.822;
    float strip=floor(uv.x/pitch+2.);
    float t=uv.x*4.95+strip*.58+.163*sin(uv.y*2.31+strip*3.846);
    float ripple=sin(t*6.283+.64*sin(uv.y*2.87));
    float seam=lineGrid(vec2(uv.x/pitch,.5),vec2(.014,0.));
    float crease=grainNoise(uv*vec2(25.,2.6));
    float gloss=pow(1.-abs(dot(eye,normalW)),2.);
    c*=.823+.086*ripple-.287*seam+.157*crease+.161*hash(vec2(strip,3.));
    spec+=c*(.158+.48*gloss+.23*pow(max(0.,ripple),6.))*(.46+.54*uEvening);
    break;
  }
  case 111: {
    float wave=fract(vWorld.y*3.2+atan(normalW.x,normalW.z)*.15915-.424*uTime);
    c=wave<.238?vec3(.028,.181,1.):wave>.5&&wave<.716?vec3(.943,.065,.092):vec3(.914,.972,1.);
    spec=c*(.431+1.24*uEvening);
    break;
  }
  case 112: {
    // Reflect the real position and dimensions of the entrance sign
    // into the underside of the copper-coloured canopy.
    vec2 ex=uBadgeProjector.zw,ez=vec2(-ex.y,ex.x);
    vec2 rel=pos-uBadgeProjector.xy;
    vec2 p=vec2(dot(rel,ex)-3.182,dot(rel,ez)+10.065);
    float t=(p.y-1.055)/max(.035,dot(eye.xz,ez));
    vec2 q=vec2(p.x-t*dot(eye.xz,ex),vWorld.y+t*eye.y);
    float horizontal=1.-smoothstep(2.295,2.829,abs(q.x));
    float vertical=1.-smoothstep(.67,1.081,abs(q.y-3.928));
    float reflected=horizontal*vertical*smoothstep(.03,.174,dot(eye.xz,ez))*step(0.,t);
    vec2 uvTitle=(q-vec2(0.,3.794))/vec2(4.36,1.085)+.5;
    float glyphs=all(lessThan(abs(uvTitle-.5),vec2(.5)))?
      textureLod(uLetters,uFirstScript.xy+uvTitle*uFirstScript.zw,2.4).a:0.;
    vec3 sign=mix(vec3(.817,.54,.109),vec3(.987,.961,.843),.71*glyphs);
    vec2 spots=vec2(p.x/1.511,(p.y-1.928)/1.317);
    float light=exp(-dot(fract(spots+.5)-.5,fract(spots+.5)-.5)*18.);
    float side=smoothstep(2.29,3.41,abs(p.x));
    float color=1.-smoothstep(1.777,3.929,p.y);
    c*=.67+.26*reflected;
    spec+=mix(vec3(.257,.118,.119)+vec3(.14,.21,.43)*side,sign,.891*reflected)*(.11+.87*uNight);
    spec+=vec3(1.,.854,.667)*(.267*light+.156*color)*uNight;
    break;
  }
  case 103: {
    // The signals have two opposed phases, three seconds of amber and
    // two seconds of all-red clearance. Draw the LED board in place so
    // the countdown and the adjacent lenses always use the same clock.
    int panel=int(floor(uv.x*.5));
    vec2 p=vec2(uv.x-float(panel)*2.,uv.y);
    float phase=mod(uTraffic+((panel>=3&&panel<=5)||panel==7?32.:0.),64.);
    int state=phase<27.?2:(phase<30.?1:0);
    vec3 glow=state==0?vec3(1.,.012,.013):state==1?vec3(1.,.424,.012):vec3(.026,.925,.444);
    float fill=0.;
    if(panel<6){
      float r=length(p-.5);
      if(r>.495)discard;
      fill=panel%3==state?1.-.263*smoothstep(.23,.485,r):0.;
      c*=.296+.18*(1.-r);
    }else{
      int timeLeft=int(ceil((state==2?27.:(state==1?30.:64.))-phase));
      int n=p.x<.5?timeLeft/10:timeLeft%10;
      // Bits clockwise from the top, with the centre bar last.
      int bits=n==0?63:n==1?6:n==2?91:n==3?79:n==4?102:n==5?109:n==6?125:n==7?7:n==8?127:111;
      vec2 a=vec2(fract(p.x*2.)-.5,p.y-.5);
      float d=abs(a.x)-.309;
      float top=abs(a.y)-.381;
      bool vertical=abs(d)<min(abs(top),abs(a.y))*1.24;
      int bar=vertical?(a.x>0.?(a.y>0.?1:2):(a.y>0.?5:4)):(abs(a.y)<.19?6:(a.y>0.?0:3));
      float delta=vertical?abs(d)*.59:min(abs(top),abs(a.y));
      float w=clamp(fwidth(p.y)*.56,.003,.061);
      if(((bits>>bar)&1)>0)fill=(1.-smoothstep(.031-w,.031+w,delta))*step(max(d,top),.048);
      c*=.32;
    }
    float scale=1.-smoothstep(7.,21.,distanceToEye);
    vec2 grid=fract(p*(panel<6?vec2(17.):vec2(35.,31.)))-.5;
    fill*=1.-.563*scale*smoothstep(.273,.544,length(grid));
    spec=glow*(.79+uNight*.58)*fill;
    break;
  }
  case 9: {
    spec=c*(.24+uEvening*.5+uNight*2.);
    break;
  }
  #endif
  case 10: {
    c*=(.54+texture2D(uRoad,st/3.).r*6.6)*(.7+texture2D(uBark,st/vec2(5.,10.)).g*2.2);
    ground=true;
    break;
  }
  #ifndef PLANT_PASS
  case 73: {
    float stroke=uv.x+.04*sin(uv.y*4.2)+.021*sin(uv.x*3.+uv.y*1.4);
    float ridges=cos(112.*stroke)*(1.-smoothstep(.005,.037,fwidth(stroke)));
    float grain=texture2D(uRoad,st*1.721).g;
    float patches=grainNoise(st*3.27)+.43*grainNoise(st*13.);
    float rim=min(min(uv.x,3.052-uv.x),min(uv.y,8.976-uv.y));
    c*=.53+4.22*grain+.23*patches+.052*ridges;
    c+=vec3(.067,.048,.021)*smoothstep(.105,.177,grain);
    ao*=.719+.281*smoothstep(.0,.134,rim);
    ground=true;
    break;
  }
  case 129: {
    // Interlocking outdoor tiles. Suppress the perforations before they
    // become smaller than one pixel. The larger seams survive longer.
    vec2 q=pos*3.2;
    vec2 a=fwidth(q);
    float nearTile=1.-smoothstep(.005,.046,length(a));
    float joint=lineGrid(q,vec2(.005))*(1.-smoothstep(.12,.74,length(a)));
    float holes=lineGrid(q*23.,vec2(.154));
    float relief=.32*nearTile*(holes-.48);
    float granule=texture2D(uRoad,pos*1.82).g;
    float randTile=hash(floor(q))-.51;
    c*=(.79+.332*mottles(pos*.197)+1.94*granule+.069*randTile*(1.-smoothstep(.2,.99,length(a))))*(1.-joint*.451+relief);
    ground=true;
    break;
  }
  case 130: case 131: {
    // The chalk has worn down to flecks along the straight. Use the
    // same speckle in the line and the rubber under it, in world space.
    vec2 grit=texture2D(uRoad,pos*1.616).rg;
    float dust=texture2D(uRoad,pos*.326).g;
    float broad=texture2D(uGrass,pos*.093).r;
    float fade=grainNoise(pos*.271+grit*.143);
    float wear=.36*broad+.56*fade+.65*dust+grit.g;
    vec3 base=k==131?vec3(.527,.144,.105):c;
    c=base*(.493+2.95*grit.r+1.65*dust+.389*broad+.173*fade);
    c+=vec3(.094,.079,.068)*smoothstep(.095,.155,grit.r);
    if(k==131){
      float pigment=1.-smoothstep(.384,.693,wear);
      float worn=.13+.49*pigment+.141*(fade-.5);
      c=mix(c,vec3(.912,.862,.744)*(.747+3.75*grit.g),worn);
    }
    ground=true;
    break;
  }
  case 11: case 95: {
    float grit=texture2D(uRoad,st*1.42).r;
    float abrasion=texture2D(uRoad,st/3.2).g;
    float chips=smoothstep(.063,.117,grit);
    float wash=texture2D(uWall,st/11.).r;
    c*=.44+grit*2.67+abrasion*2.31+.37*wash+.122*chips;
    c+=vec3(.032,.028,.024)*smoothstep(.116,.148,grit);
    if(k==95){
      float grains=texture2D(uRoad,pos*3.15).r;
      c*=.61+grains*4.41+wash*.43;
      c+=vec3(.045,.043,.043)*smoothstep(.121,.191,grains);
    }
    ground=true;
    break;
  }
  case 83: {
    vec2 grain=texture2D(uRoad,pos*1.87).rg;
    float stain=mottles(pos*.528);
    float lichen=texture2D(uGrass,pos*1.425).g;
    float fleck=smoothstep(.119,.188,grain.x);
    c*=.582+2.773*grain.y+1.914*grain.x+.231*stain;
    c=mix(c,vec3(.242,.226,.179),smoothstep(.24,.47,lichen)*.41);
    c+=vec3(.053,.052,.049)*fleck;
    ground=true;
    break;
  }
  case 119: {
    // Chipped edges wick up moisture. Fine aggregate is in ground space
    // to avoid a repeated stamp from one skewed flagstone to the next.
    vec2 border=min(uv,1.-uv);
    float d=min(border.x,border.y);
    float grit=texture2D(uRoad,pos*1.417).g;
    float tooth=texture2D(uGrass,pos*2.859).g;
    float dirt=grainNoise(pos*5.337+.516*tooth);
    float water=grainNoise(pos*1.548+vec2(.338,.168)*dirt);
    float damp=1.-smoothstep(-.025,.147,d+.17*(dirt-.498)+.061*(tooth-.25));
    float pocks=smoothstep(.714,.94,grainNoise(pos*64.)+.389*grit);
    c*=.503+.261*dirt+.303*water+.928*grit+.628*tooth-.261*pocks;
    c*=mix(vec3(1.),vec3(.53,.557,.491),damp);
    c*=1.-.41*smoothstep(.735,.91,water*.53+dirt*.39+tooth*.282);
    ground=true;
    break;
  }
  case 133: {
    // Diagonal concrete lattice above the south bend. Vertical UV is
    // measured from toe to crest even where the bank gets steeper.
    vec2 p=vec2(uv.x,uv.y*2.957);
    vec2 q=vec2(p.x+p.y,p.x-p.y)*2.18;
    float grit=texture2D(uRoad,p*.961).g;
    float earth=texture2D(uGrass,p*.48).g;
    float spot=grainNoise(p*6.7);
    float open=1.-lineGrid(q,vec2(.108+.041*(spot-.45)));
    float bar=lineGrid(q+.094,vec2(.041));
    float rim=1.-smoothstep(.026,.052,min(uv.y,1.-uv.y));
    float weed=smoothstep(.667,.921,earth*1.08+.774*spot);
    vec3 pit=mix(vec3(.083,.069,.044),vec3(.106,.134,.046),weed);
    c=mix(c*(.817+1.604*grit+spot*.437+.237*bar),pit*(.423+earth*2.16),open*(1.-rim));
    c*=.704+.316*smoothstep(.0,.246,uv.y);
    ground=true;
    break;
  }
  case 128: case 127: {
    // The walk and the wider parking aprons share the running bond.
    vec2 p=mat2(.877571,.479446,-.479446,.877571)*pos;
    if(k==128)p=pos.yx;
    vec2 q=p/(k==128?vec2(.108,.216):vec2(.117,.234));
    q.y+=.5*mod(floor(q.x),2.);
    float face=hash(floor(q));
    float grain=texture2D(uRoad,p*.737).g;
    float grit=texture2D(uGrass,p*.461).g;
    float moss=grainNoise(pos*1.68)+.277*grit;
    float amount=1.-smoothstep(.163,1.344,length(fwidth(q)));
    float joint=lineGrid(q,vec2(.022,.014));
    float wet=grainNoise(.25*pos+grit*.158);
    c*=vec3(1.02,.971,.928)+vec3(-.097,.072,.098)*(face-.55)*amount;
    c*=.615+.942*grain+.621*grit+.284*wet+(.228*(face-.5)-(.47+.256*moss)*joint)*amount;
    c=mix(c,c*vec3(.522,.571,.418),smoothstep(.724,.871,moss)*joint*amount);
    if(k==128){
      float rim=1.-smoothstep(.02,.348,min(uv.x,3.923-uv.x)+.13*(moss-.65));
      float scuff=grainNoise(.66*pos+.18*grit);
      float chips=smoothstep(.71,.919,grainNoise(pos*28.)+.44*grit);
      c=mix(c,c*vec3(.643,.747,.561),rim*(.41+.574*scuff));
      c*=.837+.289*scuff+.289*chips*amount;
      c=mix(c,vec3(.187,.148,.12),smoothstep(.69,.923,.424*moss+.634*scuff+grit*.396)*.79);
    }
    ground=true;
    break;
  }
  case 126: {
    // Longitudinal brush marks, aggregate and dirt caught along the two
    // exposed edges. The second UV measures distance around the bends.
    float grit=texture2D(uRoad,pos*.61).g;
    float grain=texture2D(uRoad,pos*1.27).r;
    float wash=texture2D(uWall,pos*.095).r;
    float chip=texture2D(uGrass,pos*.914).g;
    float cloud=grainNoise(pos*1.547+grit*.053);
    float brush=grainNoise(uv*vec2(76.11,2.18)+wash*.3);
    float nearPath=1.-smoothstep(8.,29.,distanceToEye);
    float rim=1.-smoothstep(.0,.172,1.-abs(uv.x)+.203*(cloud-.54)+.081*chip);
    c*=.591+grit*1.433+grain*1.912+wash*.319+cloud*.124;
    c*=1.+nearPath*((brush-.51)*.083+.128*smoothstep(.72,.86,chip+grain));
    c=mix(c,c*vec3(.686,.57,.438),rim*(.734+.702*chip));
    ground=true;
    break;
  }
  case 117: {
    // U,V are metres in the frame of the Lan arcade. Follow the shortcut
    // behind the parked car, then fade at the edges into the lawns.
    float grit=texture2D(uRoad,pos*.837).r;
    float dust=texture2D(uGrass,pos*1.342).g;
    float soilNoise=grainNoise(pos*1.753+.255*dust);
    float crumb=grainNoise(pos*21.31);
    float line=clamp(-1.284*(uv.x+14.021),-.32,3.136);
    float way=1.-smoothstep(.153,.889,abs(uv.y-line)+.533*(soilNoise+.683*crumb-.828));
    float rim=min(uv.y+3.642,4.296-uv.y);
    float loam=smoothstep(.134,.823,soilNoise*.719+.651*dust+.178*crumb)*(1.-way);
    float pebble=smoothstep(.675,.85,crumb*.884+grit*1.42);
    vec3 turf=mix(vec3(.082,.104,.028),vec3(.163,.119,.071),uWinter*.74);
    c=mix(c,turf,loam);
    c=mix(c,vec3(.291,.223,.154),way*(.657+.29*soilNoise));
    c*=.291+1.14*dust+3.256*grit+.415*soilNoise+.211*crumb;
    c+=pebble*vec3(.128,.112,.082);
    c=mix(turf*(.21+dust*2.14),c,smoothstep(.01,.614,rim+.642*(soilNoise-.47)));
    ground=true;
    break;
  }
  case 132: {
    // Worn earth between the bend and the whitewashed poplars. The
    // first UV measures signed distance from the footpath centreline.
    vec2 grit=texture2D(uRoad,pos*.81).rg;
    vec2 hay=texture2D(uGrass,pos*.37).rg;
    float fleck=texture2D(uGrass,pos*1.66).g;
    float fine=grainNoise(pos*1.953);
    float blotch=grainNoise(pos*.587+hay.r*.211);
    float soil=1.-smoothstep(.387,1.564,abs(uv.x)+.91*(fine-.5)+.73*hay.g+.772*(blotch-.5));
    float patchy=smoothstep(.412,.786,hay.r*.537+hay.g+.386*fleck+.29*blotch);
    vec3 dry=c*mix(vec3(.481,.842,.621),vec3(1.117,1.163,1.216),smoothstep(.27,.624,blotch));
    vec3 lawn=mix(vec3(.156,.266,.071),dry,uWinter)*(.321+1.032*hay.r+1.498*fleck);
    vec3 dirt=vec3(.249,.177,.122)*(.194+.56*fine+4.244*grit.r+3.156*grit.g+1.537*fleck);
    c=mix(lawn,dirt,max(soil,.776*patchy));
    c+=vec3(.134,.113,.073)*smoothstep(.241,.39,fleck)*(.47+.53*uWinter);
    ground=true;
    break;
  }
  case 97: {
    // Patchy, straw-coloured turf below the clinic's osmanthus trees.
    // Local axes follow the banks. Individual blades and dry leaves take
    // over from the colour variation in the last few metres.
    float green=texture2D(uGrass,pos*.064).r;
    float broad=texture2D(uGrass,pos*.234+vec2(.22,.64)).r;
    float blade=texture2D(uGrass,pos*.938).g;
    float dry=texture2D(uRoad,pos*.548).r;
    float straw=smoothstep(.45,.726,broad*.57+1.14*green+.23*blade);
    float dirt=1.-smoothstep(.219,.452,broad*.683+green*.5+blade*.23);
    vec3 grass=c*mix(vec3(.801,.948,.719),vec3(1.239,1.093,1.118),straw);
    c=mix(grass,vec3(.184,.129,.072),dirt*.754);
    c*=.296+blade*1.568+dry*2.871+broad*.634;
    c+=vec3(.093,.068,.033)*smoothstep(.267,.438,blade);
    ground=true;
    break;
  }
  case 82: {
    // Short, combed fibres on the sloped amphitheatre surface, with
    // sparse straw and a narrow contact shadow at the stone edges.
    vec2 lay=pos*vec2(1.92,1.13);
    float fibre=texture2D(uGrass,lay).g;
    float wear=texture2D(uGrass,lay*.125).r;
    float fine=texture2D(uRoad,lay*.66).g;
    float thread=1.-lineGrid(uv*vec2(85.,2.),vec2(.123,.003));
    float trim=1.-smoothstep(.002,.045,uv.y);
    c*=.572+fibre*.918+fine*1.755+wear*.621;
    c*=1.-.084*trim+.071*(thread-.51);
    c+=vec3(.071,.055,.027)*smoothstep(.393,.477,fibre);
    ground=true;
    break;
  }
  case 15: {
    vec2 grass=st*vec2(2.32,1.21);
    float blades=texture2D(uGrass,grass).g;
    float imprint=texture2D(uRoad,st*.75).r;
    float broad=texture2D(uGrass,st*.068).r;
    c*=.391+blades*.69+imprint*3.87+broad*1.21;
    c.b*=.96+.267*broad;
    ground=true;
    break;
  }
  case 13: {
    float mesh=lineGrid(uv,vec2(.071,.086));
    if(mesh<.46)discard;
    break;
  }
  case 14: {
    vec3 r=reflect(-eye,normalW);
    spec=c*(.32+.5*skyReflection(r)+pow(max(0.,dot(r,uSun)),35.));
    break;
  }
  #endif
  case 53: case 55: case 63: {
    branchGain=1.08;leafWeight=1.;
    if(distanceToEye<.286)discard;
    spec=c*(.08+.211*pow(max(0.,dot(-eye,uSun)),2.7))*(1.-uNight);
    break;
  }
  case 18: case 27: case 54: {
    branchGain=1.39;leafWeight=1.;
    vec3 t=leafColor;
    // The coloured flower cells contain painted sRGB pigment. The tree
    // and hedge masks elsewhere in this atlas store linear intensity.
    bool pigment=uv.y>.33334&&uv.y<.49999;
    c*=pigment?t.rgb*(t.rgb*.81+.19):t.rgb;
    bool lavender=pigment&&uv.x>.33334&&uv.x<.66666;
    if(uWinter>.5){
      float luma=dot(c,vec3(.212,.715,.073));
      c=mix(c,vec3(1.023,.921,.715)*luma,.304);
      c*=vec3(1.087,.913,.74);
      if(pigment)c=mix(c,vec3(.115,.126,.043)*(.5+1.54*t.g),.91);
    }
    if(lavender)c*=vec3(1.117,1.151,1.148);
    if(k==27){
      float top=.5+.5*normalW.y;
      float dapple=texture2D(uGrass,pos*.28+vWorld.y*.131).g;
      float small=texture2D(uGrass,pos*.057-vWorld.y*.057).r;
      c*=vec3(.8,.89,.9)*(.56+.31*top+.5*dapple+.47*small);
      c+=c*vec3(.18,.09,.03)*smoothstep(.5,.95,t.r);
      float translucency=pow(max(0.,dot(-eye,uSun)),2.75);
      spec+=c*vec3(.92,.93,.58)*(.064+.48*translucency)*(1.-uNight);
    }else spec=c*(.09+pow(max(0.,dot(-eye,uSun)),4.)*.45)*(1.-uNight);
    // Cool light on downward racemes remains visible beneath the leaves.
    if(lavender){
      float edge=.5+.5*normalW.y;
      spec+=c*vec3(.119,.139,.22)*(.67+.452*edge)*(1.+.49*uEvening-.93*uNight);
    }
    break;
  }
  }
  vec2 lmuv=(pos-vec2(-720.,-1750.))/vec2(1280.,2048.);
  vec3 shade=texture2D(uShade,vec2(lmuv.x,1.-lmuv.y)).rgb;
  if(ground) {
    ao*=mix(.38,1.,shade.r);
    vec3 delta=vWorld-uPlayer;
    ao*=1.-.47*exp(-dot(delta.xz,delta.xz)*5.-abs(delta.y)*2.);
  }
  // Canopy skylight. The inside of the C-shaped trellis sees less sky
  // than the tips of the same vines, especially down behind the seats.
  // Share the rib ellipse and both openings with the actual geometry.
  float arbourEnd=abs(pos.y-uPromenade.y)-uPromenade.z;
  vec2 arch=(vWorld.xy-uWisteria.xy)*uWisteria.zw;
  if(arbourEnd<2.2&&abs(arch.x)<1.5&&arch.y<1.4){
    float gap=grainNoise(pos*vec2(.71,.49)+vWorld.y*vec2(-.23,.273));
    float rim=dot(arch,arch)+gap*.32;
    float roof=1.-smoothstep(1.04,1.83,rim);
    float mouth=1.-smoothstep(-2.46,1.87,arbourEnd+.94*gap);
    float side=smoothstep(-1.42,.724,arch.x);
    float cover=roof*mouth*(.878+.125*gap)*(.319+.681*side)*(1.-.791*uWinter);
    float wall=smoothstep(.06,.972,vWorld.y);
    ao*=1.-cover*(.329+.371*wall);
    spec*=1.-cover*(.181+.247*wall);
    c*=mix(vec3(1.),vec3(.927,.971,1.071),cover);
  }
  // Diffuse ceiling light plus a little warm bounce from the floor. Project
  // to room axes, so the falloff follows desk rows and stops at the glazing.
  float indoor=0.;
  if(uEnclosure.w>0.&&vWorld.y>=uEnclosure.z-.02&&vWorld.y<uEnclosure.w){
    vec2 p=pos-uEnclosure.xy;
    vec2 local=vec2(dot(p,uRoomAxes.xy*vec2(1.,-1.)),dot(p,uRoomAxes.yx));
    vec2 gap=uRoomAxes.zw-abs(local);
    indoor=smoothstep(.08,.58,min(gap.x,gap.y));
    if(indoor>0.){
      float y=(vWorld.y-uEnclosure.z)/(uEnclosure.w-uEnclosure.z);
      vec2 bulb=local/(uRoomAxes.zw*vec2(.54,.578));
      vec2 light=bulb-clamp(floor(bulb+.5),-1.,1.);
      float pool=exp(-5.3*dot(light,light));
      float ceiling=1.-smoothstep(.74,.98,y);
      float weight=(.129+.125*pool)*(.48+.52*ceiling)+.139*shade.g;
      float up=.788+.222*normalW.y;
      spec+=c*vec3(1.,.919,.817)*up*(weight+.084*uEvening+.265*uNight)*indoor*ao;
    }
  }
  if(pos.x>-211.&&pos.x< -12.&&pos.y> -367.&&pos.y< -19.&&vWorld.y<9.01){
    vec4 light=schoolSample(pos);
    float fall=1.-.884*smoothstep(3.589,8.712,vWorld.y);
    float weight=light.r*fall;
    // Outside sky light should not fill the unlit end halls. The baked
    // fixture field keeps the edges of doorways bright, independent of
    // frame rate and camera direction. Leave self-lit signs untouched.
    if(uNight>.001&&pos.y< -94.&&pos.x< -31.){
      float central=1.-smoothstep(3.784,4.43,vWorld.y);
      float shadeHall=central*(1.-smoothstep(.03,.433,weight));
      float rear=smoothstep(141.,144.,-pos.x)*step(-275.,pos.y);
      float darkEnd=1.-smoothstep(12.,14.45,abs(pos.y+(pos.y> -184.?138.24:229.76)));
      float closed=rear*darkEnd*(1.-smoothstep(196.,198.4,-pos.x));
      // At the west end of the south passage in Boya, both walls
      // block the warm exterior lights. Leave the open joins bright.
      vec2 passage=abs(pos-vec2(-121.288,-218.64));
      float unlit=1.-smoothstep(-.14,1.87,max(passage.x-3.143,passage.y-1.39));
      // Beyond the dark passage, light enters the gym along its glazed
      // sides and from the east corridor. Its ceiling lights stay off.
      vec2 court=abs(pos-vec2(-107.873,-218.64));
      float gym=1.-smoothstep(-.573,2.511,max(court.x-7.851,court.y-6.014));
      float dim=central*uNight*max(unlit,.524*gym);
      shade.g*=1.-.954*dim;
      weight*=1.-.568*dim;
      // Only the back hall of Boya is unlit on both sides. Printed
      // displays in this hall pick up the same weak ambient light as
      // their frames, while the exit signs keep their own illumination.
      float westBoya=smoothstep(180.4,184.,-pos.x)*(1.-smoothstep(12.,16.,abs(pos.y+229.76)));
      // The light at the 3-118 door reaches back around the south
      // corner. Keep the dark stair and the window bays out of it.
      float corner=smoothstep(-191.,-185.56,pos.x)*smoothstep(-222.113,-218.867,pos.y)
                  *(1.-smoothstep(-216.,-214.,pos.y));
      float blackout=westBoya*central*uNight*(1.-corner);
      if(k==8)spec*=1.-.954*blackout;
      weight*=1.-.518*blackout;
      shade.g*=1.-.882*blackout;
      float respite=(.247+.532*max(closed,.932*dim))*uNight*shadeHall;
      ao*=(1.-respite)*(1.-.628*blackout);
      if(k==134||k==135||k==136||k==140||k==142)spec*=1.-respite*.617;
      if(k==138)spec*=1.-.851*dim;
      if(k==134&&ground&&blackout>.001){
        // Amber light entering the dark west lobby through the two
        // glazed bays. Keep its footprint fixed on the warm floor tiles.
        float westDoor=smoothstep(186.,194.,-pos.x);
        float pier=1.-smoothstep(.41,1.68,abs(abs(pos.y+229.76)-3.97));
        float spill=(.041+.062*westDoor)*(1.-.52*westDoor*pier);
        spec+=c*vec3(1.,.792,.511)*spill*blackout;
      }
      c.b*=1.-.171*dim;
    }
    if(weight>.003){
      float blend=smoothstep(.05,.455,weight);
      indoor=max(indoor,blend);
      float facing=.927+.102*normalW.y+.029*normalW.x-.016*normalW.z;
      float edge=light.a*(1.-smoothstep(.34,1.566,vWorld.y-.396));
      float volume=(.196+.166*uEvening+.527*uNight)*weight*(.65+.356*weight);
      vec3 lamp=vec3(1.071,1.047,.876);
      lamp+=vec3(.118,.362,.776)*max(0.,light.b-.504);
      float red=max(0.,.493-light.b);
      lamp+=vec3(2.784,-1.561,-1.404)*red;
      if(red>.001){
        vec2 door=pos-vec2(-167.893,-217.58);
        if(k==136){
          // The red sign reflects as a short, bright band in the
          // ceiling panels above the leaf, following its long edge.
          vec2 d=vec2(max(0.,abs(door.x)-.314),door.y+.186)*vec2(1.76,1.34);
          float t=1./(1.+dot(d,d)*2.21);
          spec+=(vec3(1.467,.023,.097)*t+vec3(1.22,.78,.85)*t*t)*uNight*(2.*red);
        }
        if(k==86)spec+=vec3(.94,.008,.024)*red*uNight*max(normalW.z,.0);
        if(k==134&&ground){
          // Thin fan of light through the gap in the open leaf. Keep
          // it inside the gallery and on the lit side of the threshold.
          float depth=clamp(-door.y,0.,2.7);
          float spread=abs(door.x+.115+.507*depth);
          float slit=1.-smoothstep(.031+.051*depth,.093+.264*depth,spread);
          spec+=vec3(.94,.858,.659)*slit*red*(1.-smoothstep(.43,2.681,depth))*uNight;
        }
      }
      c.gb*=1.-.619*red*uNight;
      volume*=1.-.932*red*uNight;
      float bounce=(1.-.51*edge)*(1.-.287*max(-normalW.y,0.));
      spec+=c*lamp*volume*facing*bounce*mix(.604,1.,ao);
      // The high ceiling of 2-100 catches the cool wash from the
      // closely spaced panels. Stop at the two doors to the dark arcade.
      if(k==136&&normalW.y<-.92&&vWorld.y>4.51&&vWorld.y<4.81&&
          pos.x> -79.93&&pos.x< -50.02&&abs(pos.y+176.661)<9.39)
        spec+=c*vec3(.315,.344,.38)*uNight*weight;
      ao*=1.-edge*.273;
    }
  }
  if(uNight+.12*uEvening>.01){
    float groundHeight=min(vWorld.y,abs(vWorld.y-uPlayer.y)+smoothstep(12.,67.,length(pos-uPlayer.xz))*8.);
    // Spill from the continuous cool perimeter strip at the lakeside pavilion.
    vec2 pier=abs(pos-vec2(84.74,-55.1))-vec2(10.,13.28);
    float strip=(1.-smoothstep(-.123,2.56,max(pier.x,pier.y)))*smoothstep(-.85,.5,vWorld.y);
    vec3 lamp=mix(vec3(1.,.67,.37),vec3(.413,.847,1.552),strip);
    spec+=c*lamp*shade.g*(.11*uEvening+1.03*uNight)*(1.-.737*indoor)*max(0.,1.-.09*groundHeight);
    if(branchGain>0.&&uNight>.01&&distanceToEye<119.){
      float gain=3.32*branchGain*uNight*(1.-smoothstep(78.,119.,distanceToEye));
      spec+=c*branchLight(vWorld,normalW,eye,leafWeight)*gain;
    }
    // Warm grazing light from the projecting arms, on the brick and the
    // arbour. Use the actual positions instead of repeating a fixed period.
    if(pos.x>8.&&pos.x<29.&&pos.y< -59.&&pos.y> -520.&&vWorld.y<7.8){
      vec4 row=texelFetch(uWalkLights,ivec2(clamp(int(-pos.y),0,511),0),0);
      vec2 dz=row.zw-pos.y;
      vec2 xy=row.xy-vWorld.xy;
      vec2 d2=max(vec2(.17),dot(xy,xy)+dz*dz);
      vec2 invR=inversesqrt(d2);
      vec2 cone=clamp((xy.y+.37)*invR,0.,1.);
      vec2 spill=(.144+.856*cone)*(1.-smoothstep(41.,101.,d2));
      // Account for both heads between neighbouring lamp posts. Let the
      // second one fade away before another post takes its place.
      vec2 coverage=1.-smoothstep(1.,5.4,abs(dz)-abs(dz.yx));
      vec2 incidence=.25+.75*abs((dot(normalW.xy,xy)+normalW.z*dz)*invR);
      float wash=dot(incidence*spill,coverage*vec2(30.)/(11.+d2));
      float warmth=(.655*uEvening-.193*uNight)*smoothstep(8.,11.,pos.x);
      spec+=c*vec3(1.17,.859,.479)*wash*warmth;
    }
    if(uBike.w>.001&&distanceToEye<43.){
      vec3 rel=vWorld-uPlayer-vec3(0.,.91,0.);
      vec3 dir=normalize(uBike.xyz);
      float forward=dot(rel,dir);
      vec3 offset=rel-forward*dir;
      float radius=.17*max(0.,forward)+.05;
      float spread=exp(-dot(offset,offset)/(radius*radius));
      float mask=smoothstep(1.,2.2,forward)*(1.-smoothstep(6.,23.,forward));
      spec+=c*vec3(1.16,1.09,.88)*spread*mask*(.39*uEvening+1.37*uNight);
    }
  }
  // Local shop lighting stays inside the ground-floor arcade. The field
  // is shared with actors. Direction and irradiance occupy two regions
  // of the same atlas, independent of the number of lamps.
  vec2 shopUV=(pos-uShopBounds.xy)/uShopBounds.zw;
  if(all(lessThan(abs(shopUV-.5),vec2(.5)))&&vWorld.y<6.1){
    vec2 lightUV=vec2(clamp(shopUV.x*.5,.00056,.49944),shopUV.y);
    vec4 localLight=shopSample(lightUV);
    float top=1.-smoothstep(4.6,6.1,vWorld.y);
    float bounce=(.084+.157*uEvening+.759*uNight)*top;
    vec3 spill=localLight.rgb*3.1875;
    vec3 delta=vWorld-uPlayer;
    float contact=1.-.571*exp(-dot(delta.xz,delta.xz)*3.7-abs(delta.y)*1.57);
    if(k!=105&&k!=106&&k!=107&&k!=112&&k!=120){
      vec4 field=shopSample(lightUV+vec2(.5,0.));
      vec3 dir=(field.rgb*255.-128.)/127.;
      float cosine=max(0.,dot(normalW,dir));
      float diffuse=mix(.209+.761*cosine,.831,field.a);
      if(k==108)diffuse=.371+.193*cosine;
      float downlight=localLight.a*(.31+.493*max(0.,normalW.y));
      vec3 wash=c*(spill*diffuse+downlight);
      if(k==36){
        // Satin cladding has a vertical ribbon of reflected window
        // light and a dark side under the overhang.
        vec3 h=dir+eye;
        vec2 hXZ=h.xz*inversesqrt(.002+dot(h.xz,h.xz));
        float rim=max(0.,dot(normalW.xz,hXZ));
        wash=wash*(.718+.163*field.a)+spill*(.128*pow(rim,14.)+.138*pow(rim,61.));
      }
      // Roll off only the reflected light. Self-lit type, lanterns and
      // the projected crest keep their own emission and original colours.
      float peak=max(wash.r,max(wash.g,wash.b));
      float shoulder=max(0.,peak-.407);
      float rolloff=(peak-shoulder+shoulder/(1.+1.967*shoulder))/max(.001,peak);
      spec+=wash*mix(1.,rolloff,uNight)*bounce*contact*mix(.57,1.,ao);
    }
    if(normalW.y>.83&&vWorld.y<.407&&dot(delta.xz,delta.xz)<4441.){
      float contactShade=texture2D(uArcadeShade,shopUV).r;
      contactShade*=1.-smoothstep(2119.,4441.,dot(delta.xz,delta.xz));
      ao*=1.-contactShade*(.331+.36*uNight);
      spec*=1.-contactShade*(.307+.692*uNight);
    }
    if(uNight>.01&&uFootprints[0].w>0.&&normalW.y>.832&&vWorld.y<.41&&
       dot(delta.xz,delta.xz)<514.){
      float shadow=studentShade(pos)*uNight;
      spec*=1.-shadow;
      c*=1.-.397*shadow;
    }
    // Project onto the actual paving and markings. Neither a painted
    // overlay in daylight nor an extra coplanar mesh is needed.
    if(uNight>.01&&vWorld.y<.094&&normalW.y>.83){
      vec2 axis=uBadgeProjector.zw;
      vec2 d=pos-uBadgeProjector.xy;
      vec2 q=vec2(dot(d,axis),dot(d,vec2(axis.y,-axis.x)));
      float r=length(q);
      if(r<3.64){
        vec2 uvMark=clamp(q/4.81+.5,.001,.999);
        vec4 enamel=texture2D(uLetters,uCrest.xy+uvMark*uCrest.zw);
        float ink=(1.-smoothstep(.048,.753,enamel.g))*enamel.a;
        vec3 beam=mix(vec3(.98,.989,1.),vec3(.135,.062,.566),ink);
        float disc=1.-smoothstep(3.018,3.09,r);
        float ring=1.-smoothstep(.016,.034,abs(r-2.879));
        float fall=1.-smoothstep(2.88,3.64,r);
        // Sample the live cast silhouettes in world space. The soft
        // boundary stays narrow enough to show a wheel through its spokes.
        float cover=0.;
        if(uShadowDisc>0.){
          vec2 uv=d*uShadowDisc+.5;
          vec2 tap=vec2(.00146,.00056);
          cover=.36*texture2D(uBeamMask,uv).r+.16*(
            texture2D(uBeamMask,uv+tap).r+texture2D(uBeamMask,uv-tap).r+
            texture2D(uBeamMask,uv+vec2(-tap.y,tap.x)).r+
            texture2D(uBeamMask,uv+vec2(tap.y,-tap.x)).r);
        }
        float print=(.832*disc+.112*fall)*uNight*(1.-cover);
        spec=mix(spec*(1.-.897*cover*disc),mix(beam,vec3(.151,.091,.591),ring)*(.531+.714*c),print);
        ao*=1.-.579*cover*disc;
        c*=1.-.863*print;
      }
    }
  }
  if(uSurvey>.001){
    float coverage=smoothstep(.25,.72,shade.b);
    float weight=uSurvey*(1.-coverage);
    float grid=lineGrid(pos/100.,vec2(.0047));
    vec3 paper=mix(vec3(.584,.711,.756),vec3(.026,.056,.088),uNight);
    paper*=.94-.095*grid-.045*clamp(length((pos+vec2(100.,710.))*.00065),0.,1.);
    if(k!=3&&weight>.995)discard;
    c*=1.-weight;
    spec=mix(spec,paper,weight);
    if(k==3)spec*=1.-uSurvey*.15*textureLod(uShade,vec2(lmuv.x,1.-lmuv.y),6.4).b;
  }
  base.rgb=c;
  glow=spec;
  occ=ao;
}
