// Shared by the sky dome, glass and vehicle paint. The sun and its broad
// aureole follow the same direction as the shadow camera throughout dusk.
vec3 winterLight(vec3 d,vec3 sun,float t,vec3 clouds){
  float toward=length(sun-d);
  float above=smoothstep(.008,.693,d.y);
  vec3 horizon=mix(vec3(.694,.768,.848),vec3(.992,.806,.597),t);
  vec3 zenith=mix(vec3(.178,.368,.686),vec3(.212,.345,.592),t);
  vec3 sky=mix(mix(horizon,zenith,above),clouds,.14);
  vec3 tint=mix(vec3(1.,.803,.601),vec3(1.,.622,.254),t);
  float disc=1.-smoothstep(.0078,.0106,toward);
  return sky+tint*(.231*exp(-3.7*toward)+(.451+.454*t)*exp(-14.2*toward)
    +(.74+1.53*t)*exp(-63.*toward))+vec3(1.64,1.43,1.08)*disc;
}
