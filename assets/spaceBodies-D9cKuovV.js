import{N as e,_t as t,ft as n,j as r,ut as i,yt as a}from"./index-ig6UcRWz.js";var o=16104762,s=10273023,c=`/NASA-2026-2/earth_2k.jpg`;function l(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`);if(t){let e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,`rgba(245, 189, 58, 0.55)`),e.addColorStop(.35,`rgba(245, 189, 58, 0.16)`),e.addColorStop(1,`rgba(245, 189, 58, 0)`),t.fillStyle=e,t.fillRect(0,0,128,128)}return new r(e)}function u(){return new n({uniforms:{sunDirection:{value:new a(0,1,0)},colour:{value:new e(s)},map:{value:null},mapped:{value:0}},vertexShader:`
        #include <common>
        #include <logdepthbuf_pars_vertex>
        varying vec3 facing;
        varying vec3 toEye;
        varying vec2 place;
        void main() {
          facing = normalize(mat3(modelMatrix) * normal);
          toEye = normalize(cameraPosition - (modelMatrix * vec4(position, 1.0)).xyz);
          place = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          #include <logdepthbuf_vertex>
        }`,fragmentShader:`
        #include <common>
        #include <logdepthbuf_pars_fragment>
        uniform vec3 sunDirection;
        uniform vec3 colour;
        uniform sampler2D map;
        uniform float mapped;
        varying vec3 facing;
        varying vec3 toEye;
        varying vec2 place;
        void main() {
          #include <logdepthbuf_fragment>
          vec3 out_ = normalize(facing);
          // Daylight fades over a few degrees at the terminator, as it does through the air.
          float lit = smoothstep(-0.06, 0.25, dot(out_, sunDirection));
          vec3 land = mix(colour, texture2D(map, place).rgb, mapped);
          // The night side keeps a little light, more than it has: enough to tell the continents apart.
          vec3 shade = land * (0.035 + 1.15 * lit);
          // The air: a thin blue edge, brightest where the limb is in daylight.
          float edge = pow(1.0 - max(dot(out_, normalize(toEye)), 0.0), 3.0);
          shade += vec3(0.35, 0.55, 1.0) * edge * (0.08 + 0.9 * lit);
          gl_FragColor = vec4(shade, 1.0);
          #include <colorspace_fragment>
        }`})}function d(e,n,r,a){new t().load(c,t=>{r()?t.dispose():(t.colorSpace=i,t.anisotropy=n,e.uniforms.map.value=t,e.uniforms.mapped.value=1,a(t))})}export{d as a,l as i,o as n,u as r,s as t};