import { BufferGeometry, Float32BufferAttribute, Vector3 } from "three";

// A closed trefoil with a flattened cross-section and continuous, fluted edges.
function path(t: number) {
  return new Vector3(
    Math.sin(t) + 2 * Math.sin(2 * t),
    Math.cos(t) - 2 * Math.cos(2 * t),
    -1.22 * Math.sin(3 * t),
  );
}
export function createRibbon() {
  const length = 480,
    width = 120;
  const positions: number[] = [],
    indices: number[] = [],
    uv: number[] = [];
  for (let i = 0; i <= length; i++) {
    const t = (i / length) * Math.PI * 2;
    const center = path(t);
    const tangent = path(t + 0.0001)
      .sub(path(t - 0.0001))
      .normalize();
    const side = new Vector3(tangent.y, -tangent.x, 0).normalize();
    side.applyAxisAngle(tangent, 0.72 * Math.cos(3 * t + 0.55) + 0.42);
    const up = tangent.clone().cross(side);
    for (let j = 0; j <= width; j++) {
      const a = (j / width) * 2 * Math.PI;
      const point = center
        .clone()
        .addScaledVector(side, 0.84 * Math.cos(a))
        .addScaledVector(up, 0.46 * Math.sin(a));
      positions.push(...point.toArray());
      uv.push(i / length, j / width);
      if (i < length && j < width) {
        const k = i * (width + 1) + j;
        indices.push(
          k,
          k + 1,
          k + width + 1,
          k + 1,
          k + width + 2,
          k + width + 1,
        );
      }
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  // Weld normal directions at both UV seams without breaking the texture coordinates.
  const normals = geometry.getAttribute("normal");
  function weld(a: number, b: number) {
    const n = new Vector3()
      .fromBufferAttribute(normals, a)
      .add(new Vector3().fromBufferAttribute(normals, b))
      .normalize();
    for (const i of [a, b]) normals.setXYZ(i, n.x, n.y, n.z);
  }
  for (let i = 0; i <= length; i++)
    weld(i * (width + 1), i * (width + 1) + width);
  for (let j = 0; j <= width; j++) weld(j, length * (width + 1) + j);
  return geometry;
}
export const vertexShader = `
 varying vec3 n,eye;
 varying vec2 v;
 void main(){
 vec4 p=modelViewMatrix*vec4(position,1.);
 n=normalMatrix*normal;
 eye=-p.xyz;
 v=uv;
 gl_Position=projectionMatrix*p;
 }`;
export const fragmentShader = `
 varying vec3 n,eye;
 varying vec2 v;
 float strip(float x,float w){return exp(-pow(abs(x)/w,2.));}
 void main(){
 vec3 N=normalize(n),V=normalize(eye);
 float angle=v.y*6.2831853;
 float ridges=angle*54.;
 float freq=1.-smoothstep(0.5,3.5,fwidth(ridges));
 vec3 axis=normalize(cross(N,normalize(dFdx(eye)*dFdy(v.y)-dFdy(eye)*dFdx(v.y))));
 N=normalize(N+axis*.034*sin(ridges)*freq);
 float rim=1.-abs(dot(N,V));
 vec3 R=reflect(-V,N);
 float f=R.y+R.x*.45+.31*sin(R.z*4.+R.x*2.);
 float mask=.52+.48*cos(angle*3.+.5);
 vec3 blue=vec3(.09,.28,1.);
 vec3 col=vec3(.012,.025,.064);
 col+=vec3(.09,.13,.24)*(.5+.5*R.y);
 col+=blue*(.25+mask)*strip(f+.38,.3);
 col+=vec3(.28,.62,1.)*strip(f+.48,.08);
 col+=mix(vec3(.18,.34,.96),vec3(.83,.92,1.),mask)*strip(f-.7,.34);
 col+=vec3(.82,.92,1.)*strip(f-.84,.065);
 col+=vec3(.46,.55,.8)*strip(R.x+.83,.085);
 col+=vec3(.1,.32,.93)*strip(f-.17,.035);
 col*=.68+.32*smoothstep(-.8,.65,R.z);
 col+=vec3(.09,.32,1.)*pow(rim,2.);
 col+=vec3(.55,.83,1.)*pow(rim,5.);
 col*=1.-.38*freq*pow(.5+.5*cos(ridges),4.);
 col+=vec3(.1,.38,1.)*strip(sin(angle*4.),.09)*.85;
 col+=vec3(.4,.78,1.)*strip(sin(angle*4.),.03);
 col*=smoothstep(-2.4,1.4, -eye.z+12.)*.66+.34;
 gl_FragColor=vec4(col,1.);
 }`;
