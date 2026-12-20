  const VERTEX_SHADER = `
    attribute vec2 aPosition;
    void main() {
      gl_Position = vec4(aPosition, 0.0, 1.0);
    }
  `;

  const FRAGMENT_SHADER = `
    precision highp float;

    ${cameraGL}
    ${oceanWaves}
    uniform vec3 animal;
    uniform mat3 frame;
    uniform float mirror,wet,stroke,swimming,basking;
    uniform vec3 lagoon,deepWater;

    float fallingEdge(float high, float low, float x) {
      return 1.0 - smoothstep(low, high, x);
    }

    uniform float uTime;
    uniform vec3 uLight;
    uniform float uAurora; // off, static, animated
    uniform vec3 uPolarTint;
    uniform vec2 uPointer;

    uniform float uPet;
    uniform float uExcite;
    uniform float uWave;
    uniform float uSpinC;
    uniform float uSpinS;
    uniform float uBounce;
    uniform float uSquash;
    uniform float uEyeOpen;
    uniform float uMouth;
    uniform float uFollow;
    uniform vec3 uFur;
    uniform vec3 uBelly;
    uniform vec3 uAccent;
    uniform int uPattern;
    uniform float uGirth;
    uniform float uSnout;
    uniform float uEye;
    uniform float uWhisker;
    uniform float uTrunk;
    uniform float uHood;
    uniform float uFaceDark;
    uniform float uSmile;
    uniform float uBlushAmt;
    uniform float uBrowAngry;
    uniform float uBrowRaise;
    uniform float uWink;
    uniform float uRockC;
    uniform float uRockS;
    uniform float uBreath;
    uniform float uHeadYC;
    uniform float uHeadYS;
    uniform float uHeadZC;
    uniform float uHeadZS;
    uniform vec3 uGesture; // chest lift, flipper stroke, head pitch
    uniform float uHeadBob;
    uniform float uTailC;
    uniform float uTailS;
    uniform float uWaveC;
    uniform float uWaveS;
    uniform float uWaveC2;
    uniform float uWaveS2;

    const float PI = 3.14159265359;
    const vec3 HEAD_PIVOT = vec3(0.0, 0.74, 0.42);

    /* -------- little helpers -------- */
    vec2 rot2(vec2 v, float c, float s) {
      return vec2(c * v.x + s * v.y, -s * v.x + c * v.y);
    }

    float smin(float a, float b, float k) {
      float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
      return mix(b, a, h) - k * h * (1.0 - h);
    }

    float sdEllipsoid(vec3 p, vec3 r) {
      float k0 = length(p / r);
      float k1 = length(p / (r * r));
      return k0 * (k0 - 1.0) / max(k1, 0.00001);
    }

    float sdCapsule(vec3 p, vec3 a, vec3 b, float r) {
      vec3 pa = p - a;
      vec3 ba = b - a;
      float h = clamp(dot(pa, ba) / max(dot(ba, ba), 0.00001), 0.0, 1.0);
      return length(pa - ba * h) - r;
    }

    float segDist2(vec2 p, vec2 a, vec2 b) {
      vec2 pa = p - a;
      vec2 ba = b - a;
      float h = clamp(dot(pa, ba) / max(dot(ba, ba), 0.00001), 0.0, 1.0);
      return length(pa - ba * h);
    }

    float hash21(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    float vnoise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      float a = hash21(i);
      float b = hash21(i + vec2(1.0, 0.0));
      float c = hash21(i + vec2(0.0, 1.0));
      float d = hash21(i + vec2(1.0, 1.0));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }

    float fbm(vec2 p) {
      float s = 0.0;
      float a = 0.5;
      for (int i = 0; i < 4; i++) {
        s += a * vnoise(p);
        p = p * 2.03 + vec2(12.4, 7.2);
        a *= 0.5;
      }
      return s;
    }

    float spots2(vec2 uv, float density, float radius, float cut) {
      vec2 g = floor(uv * density);
      vec2 f = fract(uv * density);
      float m = 0.0;
      for (int j = -1; j <= 1; j++) {
        for (int i = -1; i <= 1; i++) {
          vec2 o = vec2(float(i), float(j));
          float h = hash21(g + o + 1.7);
          if (h > cut) {
            vec2 c = o + vec2(hash21(g + o + 4.1), hash21(g + o + 9.3));
            float d = length(f - c);
            m = max(m, 1.0 - smoothstep(radius, radius + 0.085, d));
          }
        }
      }
      return m;
    }

    float rings2(vec2 uv, float density, float cut) {
      vec2 g = floor(uv * density);
      vec2 f = fract(uv * density);
      float m = 0.0;
      for (int j = -1; j <= 1; j++) {
        for (int i = -1; i <= 1; i++) {
          vec2 o = vec2(float(i), float(j));
          float h = hash21(g + o + 7.1);
          if (h > cut) {
            vec2 c = o + vec2(hash21(g + o + 2.2), hash21(g + o + 5.7));
            float d = length(f - c);
            float ring = 1.0 - smoothstep(0.010, 0.030, abs(d - 0.19));
            m = max(m, ring);
          }
        }
      }
      return m;
    }

    /* -------- transforms -------- */
    vec3 rootInv(vec3 p) {
      vec3 q = p;
      q.y -= uBounce;
      q.y += .185*basking*smoothstep(.34,1.18,-q.z);
      q.y -= stroke*.063*sin(q.z*3.2);
      q.x += swimming*stroke*.16*max(.0,-q.z);

      q.xz = rot2(q.xz, uSpinC, uSpinS);
      q.xz = rot2(q.xz, uRockC, uRockS);
      q.y -= uGesture.x * (0.15*q.z + 0.068);
      q.y = 0.08 + (q.y - 0.08) / max(0.72, 1.0 - uSquash);
      q.xz /= (1.0 + 0.35 * uSquash);
      return q;
    }

    vec3 headInv(vec3 p) {
      vec3 q = p - HEAD_PIVOT - vec3(0.0, uHeadBob, 0.0);
      q.y -= uGesture.z*q.z;
      q.xz = rot2(q.xz, uHeadYC, uHeadYS);
      q.xy = rot2(q.xy, uHeadZC, uHeadZS);
      return q + HEAD_PIVOT;
    }

    float whiskerSet(vec3 p, float side) {
      float tipX = (0.30 + 0.09 * uWhisker) * side;
      float d = 1e5;
      d = min(d, sdCapsule(p, vec3(0.095 * side, 0.700, 1.125), vec3(tipX, 0.775, 1.150), 0.0032));
      d = min(d, sdCapsule(p, vec3(0.095 * side, 0.690, 1.130), vec3(tipX * 1.02, 0.705, 1.175), 0.0030));
      d = min(d, sdCapsule(p, vec3(0.095 * side, 0.680, 1.125), vec3(tipX * 0.94, 0.630, 1.155), 0.0028));
      if (uWhisker > 1.2) {
        d = min(d, sdCapsule(p, vec3(0.095 * side, 0.672, 1.115), vec3(tipX * 1.08, 0.570, 1.105), 0.0026));
      }
      return d;
    }

    /* -------- scene -------- */
    vec2 map(vec3 pw) {
      vec3 q = rootInv(pw);
      vec3 hq = headInv(q);

      float dBody = sdEllipsoid(q - vec3(0.0, 0.54, -0.08), vec3(0.52 * uGirth, 0.44 * uBreath, 0.92));
      float dChest = sdEllipsoid(q - vec3(0.0, 0.54, 0.30), vec3(0.46 * uGirth, 0.40 * uBreath, 0.44));
      float dHead = sdEllipsoid(hq - vec3(0.0, 0.81, 0.60), vec3(0.400, 0.380, 0.390));

      float d = smin(dBody, dChest, 0.15);
      d = smin(d, dHead, 0.12);

      float dMuzzle = sdEllipsoid(hq - vec3(0.0, 0.69, 0.97), vec3(0.215, 0.155, 0.215 * uSnout));
      d = smin(d, dMuzzle, 0.065);

      /* front flippers */
      {
        vec3 pivotR = vec3(0.43, 0.45, 0.30);
        vec3 fpR = q - pivotR;
        fpR.xy = rot2(fpR.xy, uWaveC, uWaveS);
        fpR.xz = rot2(fpR.xz, 0.984, 0.181);
        float dFR = sdEllipsoid(fpR - vec3(0.15, -0.075, 0.01), vec3(0.155, 0.050, 0.255));
        float stroke = uGesture.y;
        vec3 tip = vec3(0.73-0.52*stroke, 0.46-0.17*stroke+0.07*uGesture.x, 0.35+0.405*stroke);
        if (uGesture.x>0.0) dFR=mix(dFR,sdCapsule(q,pivotR,tip,0.083),uGesture.x);
        d = smin(d, dFR, 0.055);

        vec3 pivotL = vec3(-0.43, 0.45, 0.30);
        vec3 fpL = q - pivotL;
        fpL.xy = rot2(fpL.xy, uWaveC2, uWaveS2);
        fpL.xz = rot2(fpL.xz, 0.984, -0.181);
        float dFL = sdEllipsoid(fpL - vec3(-0.15, -0.075, 0.01), vec3(0.155, 0.050, 0.255));
        if (uGesture.x>0.0) dFL=mix(dFL,sdCapsule(q,pivotL,tip*vec3(-1.,1.,1.),0.083),uGesture.x);
        d = smin(d, dFL, 0.055);
      }

      /* tail flukes */
      {
        vec3 tp = q - vec3(0.0, 0.40, -1.02);
        tp.xz = rot2(tp.xz, uTailC, uTailS);
        float dTailBase = sdEllipsoid(q - vec3(0.0, 0.42, -0.99), vec3(0.30 * uGirth, 0.075, 0.24));
        d = smin(d, dTailBase, 0.06);
        float dFlukeL = sdEllipsoid(tp - vec3(-0.17, -0.015, -0.17), vec3(0.255, 0.043, 0.30));
        float dFlukeR = sdEllipsoid(tp - vec3(0.17, -0.015, -0.17), vec3(0.255, 0.043, 0.30));
        d = smin(d, smin(dFlukeL, dFlukeR, 0.03), 0.055);
      }

      vec2 res = vec2(d, 0.0);

      #ifdef MOBILE_SCENE
        // The eyes, muzzle details and whiskers all start in front of z=.8.
        // Behind the face their lower bound cannot improve this step.
        if(hq.z+res.x<.80)return res;
      #endif
      /* nose + optional elephant trunk + hood
         The muzzle's forward reach scales with uSnout, so the nose must
         ride on the front of it — otherwise long-snouted species bury it. */
      float muzzleZ = 0.215 * uSnout;
      float noseZ = 0.97 + muzzleZ - 0.026;
      vec3 noseP = hq - vec3(0.0, 0.724, noseZ);
      float dNose = sdEllipsoid(noseP, vec3(0.062, 0.040, 0.036));
      if (uTrunk > 0.01) {
        float trunkR = 0.046 + 0.008 * uTrunk;
        vec3 trA = vec3(0.0, 0.716, 1.158);
        vec3 trB = vec3(0.0, 0.655 - 0.012 * uTrunk, 1.220);
        float dTrunk = sdCapsule(hq, trA, trB, trunkR);
        float dTip = length(hq - vec3(0.0, 0.644 - 0.012 * uTrunk, 1.232)) - (0.050 + 0.006 * uTrunk);
        dTrunk = smin(dTrunk, dTip, 0.012);
        dNose = smin(dNose, dTrunk, 0.020);
      }
      if (uHood > 0.01) {
        float inflate = 0.64 + 0.36 * max(0.0, sin(uTime * 7.0)) * (0.35 + 0.65 * uExcite);
        float dHood = sdEllipsoid(hq - vec3(0.0, 0.792, 1.105), vec3(0.082, 0.076 * inflate + 0.020, 0.080));
        dNose = smin(dNose, dHood, 0.021);
      }
      if (dNose < res.x) res = vec2(dNose, 2.0);

      /* eyes: big glossy beads, with a vertical squash for blinks */
      vec2 eyeShift = vec2(uPointer.x * 0.014, uPointer.y * 0.010) * uFollow;
      float eyeOpenL = max(0.06, uEyeOpen * (1.0 - 0.94 * uWink));
      float eyeOpenR = max(0.06, uEyeOpen);
      vec3 eyeRadL = vec3(0.073 * uEye, 0.079 * uEye * eyeOpenL, 0.058 * uEye);
      vec3 eyeRadR = vec3(0.073 * uEye, 0.079 * uEye * eyeOpenR, 0.058 * uEye);
      vec3 eyeL = hq - vec3(-0.170 + eyeShift.x, 0.855 + eyeShift.y, 0.955);
      vec3 eyeR = hq - vec3(0.170 + eyeShift.x, 0.855 + eyeShift.y, 0.955);
      float dEye = min(sdEllipsoid(eyeL, eyeRadL), sdEllipsoid(eyeR, eyeRadR));
      if (dEye < res.x) res = vec2(dEye, 1.0);

      /* whiskers */
      float dWhisk = whiskerSet(vec3(abs(hq.x),hq.yz), 1.0);
      if (dWhisk < res.x) res = vec2(dWhisk, 3.0);

      return res;
    }

    vec3 calcNormal(vec3 p) {
      float e = 0.0014;
      vec2 k = vec2(1.0, -1.0);
      return normalize(
        k.xyy * map(p + k.xyy * e).x +
        k.yyx * map(p + k.yyx * e).x +
        k.yxy * map(p + k.yxy * e).x +
        k.xxx * map(p + k.xxx * e).x
      );
    }

    float calcAO(vec3 p, vec3 n) {
      #ifdef MOBILE_SCENE
        float h=.078;
        return clamp(1.-5.35*(h-map(p+n*h).x),0.,1.);
      #else
      float occ = 0.0;
      float sca = 1.0;
      for (int i = 0; i < 4; i++) {
        float h = 0.018 + 0.115 * float(i) / 3.0;
        float d = map(p + n * h).x;
        occ += (h - d) * sca;
        sca *= 0.70;
      }
      return clamp(1.0 - 2.35 * occ, 0.0, 1.0);
      #endif
    }

    vec2 trace(vec3 ro, vec3 rd) {
      /* Skip the empty air before the scene with a cheap bounding sphere. */
      vec3 oc = ro - vec3(0.0, 0.45, 0.0);
      float b = dot(oc, rd);
      float c = dot(oc, oc) - 1.8 * 1.8;
      float disc = b * b - c;
      if (disc < 0.0) return vec2(-1.0, 0.0);
      float t = max(0.02, -b - sqrt(disc));
      float endT=-b+sqrt(disc);
      #ifdef MOBILE_SCENE
        // Clip empty sky/sand in seal space. Include the full hop, head
        // tilt, flipped tail and raised chest, including during belly pats.
        if(abs(rd.y)>.0001){
          vec2 y=(vec2(-.44,1.60+.25*uGesture.x)+uBounce-ro.y)/rd.y;
          t=max(t,min(y.x,y.y));
          endT=min(endT,max(y.x,y.y));
          if(t>endT)return vec2(-1.,0.);
        }
        const int steps=64;
      #else
        const int steps=96;
      #endif
      for (int i = 0; i < steps; i++) {
        vec3 p = ro + rd * t;
        vec2 h = map(p);
        if (h.x < 0.0006 + t * 0.00035) return vec2(t, h.y);
        t += max(h.x * .92, 0.0015);
        if (t > endT) break;
      }
      return vec2(-1.0, 0.0);
    }

    /* -------- patterns -------- */
    float patternMask(vec3 q, vec3 n, float belly) {
      if (uPattern == 0) return 0.0;

      vec3 tw = pow(abs(n), vec3(3.0));
      tw /= max(0.0001, tw.x + tw.y + tw.z);

      if (uPattern == 1) {
        float a = spots2(q.zy, 17.0, 0.075, 0.46);
        float b = spots2(q.xz, 17.0, 0.075, 0.46);
        float c = spots2(q.xy, 17.0, 0.075, 0.46);
        return (a * tw.x + b * tw.y + c * tw.z) * (1.0 - belly * 0.84) * 0.62;
      }
      if (uPattern == 2) {
        float a = spots2(q.zy, 12.0, 0.100, 0.42);
        float b = spots2(q.xz, 12.0, 0.100, 0.42);
        float c = spots2(q.xy, 12.0, 0.100, 0.42);
        return (a * tw.x + b * tw.y + c * tw.z) * (1.0 - belly * 0.84) * 0.72;
      }
      if (uPattern == 3) {
        float a = rings2(q.zy, 14.0, 0.34);
        float b = rings2(q.xz, 14.0, 0.34);
        float c = rings2(q.xy, 14.0, 0.34);
        return (a * tw.x + b * tw.y + c * tw.z) * (1.0 - belly * 0.88) * 0.92;
      }
      if (uPattern == 4) {
        float zz = q.z + 0.055 * sin(q.y * 7.0 + q.x * 4.0);
        float band = max(
          fallingEdge(0.085, 0.0, abs(zz - 0.16)),
          fallingEdge(0.075, 0.0, abs(zz + 0.34))
        );
        float band2 = fallingEdge(0.042, 0.0, abs(zz - 0.64));
        band = max(band, band2 * 0.75);
        return band * (1.0 - belly * 0.9) * 0.78;
      }
      if (uPattern == 5) {
        float width = 0.37 + 0.09 * sin(q.z * 3.4 + 0.7);
        float harp = fallingEdge(width, 0.05, abs(q.x));
        harp *= fallingEdge(0.95, 0.22, q.z);
        harp *= smoothstep(-1.0, -0.78, q.z);
        harp *= smoothstep(0.34, 0.54, q.y);
        return harp * 0.94;
      }
      if (uPattern == 6) {
        float a = spots2(q.zy + fbm(q.xy * 3.0) * 0.16, 9.2, 0.145, 0.36);
        float b = spots2(q.xz + fbm(q.zy * 3.0) * 0.16, 9.2, 0.145, 0.36);
        return max(a, b) * (1.0 - belly * 0.72) * 0.82;
      }
      if (uPattern == 7) {
        float f = fbm(q.xz * 4.2 + q.y * 2.4);
        return smoothstep(0.50, 0.58, f) * smoothstep(0.30, 0.55, q.y) * (1.0 - belly * 0.8) * 0.70;
      }
      if (uPattern == 8) {
        float f = fbm(q.zy * 8.5) * 0.65 + fbm(q.xz * 18.0) * 0.35;
        return smoothstep(0.48, 0.56, f) * (1.0 - belly * 0.82) * 0.64;
      }
      if (uPattern == 9) {
        float scar = fallingEdge(0.024, 0.0, abs(sin(q.z * 14.0 + q.y * 8.0 + fbm(q.xy * 2.0) * 2.0)));
        return scar * smoothstep(0.38, 0.62, q.y) * (1.0 - belly * 0.85) * 0.42;
      }
      return 0.0;
    }

    /* -------- shading -------- */
    vec3 shadeFur(vec3 p, vec3 n, vec3 rd) {
      vec3 q = rootInv(p);
      vec3 hq = headInv(q);

      float bellyBody = fallingEdge(0.06, -0.30, q.y - 0.54) * smoothstep(-0.88, 0.30, q.z);
      float bellyHead = fallingEdge(0.05, -0.17, hq.y - 0.69) * smoothstep(0.60, 0.96, hq.z);
      float belly = clamp(max(bellyBody, bellyHead * 0.96), 0.0, 1.0);

      vec3 base = mix(uFur, uBelly, belly);
      float pat = patternMask(q, n, belly);
      float headPatternFade = 1.0 - 0.52 * smoothstep(0.60, 0.97, hq.z) * smoothstep(0.52, 0.80, hq.y);
      pat *= headPatternFade;
      base = mix(base, uAccent, pat * 0.88);

      float faceMask = smoothstep(0.60, 0.97, hq.z) * smoothstep(0.50, 0.82, hq.y);
      base = mix(base, uAccent, uFaceDark * faceMask * 0.62);

      /* plushy, slightly uneven fur color */
      float furNoise = fbm(q.xy * 7.0 + q.z * 3.1);
      base *= 0.965 + 0.07 * furNoise;

      /* rosy cheeks */
      float cheeks = 1.0 - smoothstep(0.055, 0.115, length(vec2(abs(hq.x) - 0.255, (hq.y - 0.725) * 1.42)));
      cheeks *= smoothstep(0.74, 0.97, hq.z) * (1.0 - belly * 0.3);
      float cheekStrength = 0.10 + 0.35 * clamp(uBlushAmt, 0.0, 1.0);
      base = mix(base, vec3(1.0, 0.59, 0.55), cheeks * cheekStrength);

      /* the smile / open mouth / little philtrum */
      float front = smoothstep(1.04, 1.14, hq.z);
      float smileCurve = mix(-1.1, 1.45, clamp(uSmile * 0.5 + 0.5, 0.0, 1.0));
      float smile = fallingEdge(0.014, 0.0, abs(hq.y - (0.646 + smileCurve * hq.x * hq.x))) * fallingEdge(0.100, 0.025, abs(hq.x));
      float open = (1.0 - smoothstep(0.55, 1.0, length((hq.xy - vec2(0.0, 0.642)) / vec2(0.067, 0.015 + 0.06*uMouth)))) * smoothstep(0.12, 0.35, uMouth);
      float philtrum = fallingEdge(0.005, 0.0, abs(hq.x)) * smoothstep(0.640, 0.655, hq.y) * (1.0 - smoothstep(0.680, 0.695, hq.y));
      float mouth = max(max(smile * 0.95, open), philtrum * 0.52) * front * fallingEdge(0.775, 0.675, hq.y);
      base = mix(base, vec3(0.135, 0.055, 0.065), mouth * 0.95);

      float tongue = open * fallingEdge(0.642, 0.610, hq.y) * 0.35;
      base = mix(base, vec3(0.88, 0.42, 0.43), tongue);

      /* expressive eyebrows */
      float browVisible = step(0.02, abs(uBrowRaise) + uBrowAngry);
      if (browVisible > 0.5) {
        float browBaseY = 0.925 + uBrowRaise * 0.035;
        for (int s = -1; s <= 1; s += 2) {
          float side = float(s);
          float innerY = browBaseY - uBrowAngry * 0.05;
          float outerY = browBaseY + uBrowAngry * 0.05;
          float d = segDist2(hq.xy, vec2(0.30 * side, outerY), vec2(0.065 * side, innerY));
          float brow = (1.0 - smoothstep(0.013, 0.022, d)) * smoothstep(0.85, 1.0, hq.z);
          base = mix(base, vec3(0.12, 0.08, 0.09), brow * 0.75);
        }
      }

      vec3 key = normalize(vec3(-0.48, 0.82, 0.56));
      vec3 fill = normalize(vec3(0.80, 0.18, 0.48));
      // As the belly turns skyward it catches the overhead light.
      vec3 litNormal=normalize(mix(n,frame*n,basking*.92));
      float ndl = clamp(dot(litNormal, key), 0.0, 1.0);
      float ndf = clamp(dot(litNormal, fill), 0.0, 1.0);
      float ao = calcAO(p, n);

      vec3 col = base * (0.38 + 0.80 * ndl + 0.12 * ndf);
      col += base * vec3(0.10, 0.16, 0.15) * (1.0 - n.y) * 0.34;
      col *= mix(0.46, 1.0, ao);

      float fres = pow(1.0 - clamp(dot(n, -rd), 0.0, 1.0), 2.7);
      col += vec3(0.58, 0.86, 1.0) * fres * 0.21;
      if (uAurora > 0.5) {
        vec3 rim = mix(vec3(0.54,0.43,1.0),uPolarTint,smoothstep(-0.55,0.65,p.x));
        col *= vec3(0.78,0.87,1.03);
        col += rim * (0.54*fres + 0.06*max(n.y,0.0));
      }

      float spec = pow(max(dot(reflect(rd, n), key), 0.0), 26.0) * 0.055;
      col += vec3(1.0, 0.96, 0.86) * spec;

      return col;
    }

    vec3 shadeEye(vec3 p, vec3 n, vec3 rd) {
      vec3 base = vec3(0.032, 0.028, 0.032);
      float spec = pow(max(dot(reflect(rd, n), normalize(vec3(-0.48, 0.82, 0.56))), 0.0), 80.0);
      base += vec3(1.0, 0.93, 0.82) * spec * 1.15;
      float fres = pow(1.0 - max(dot(n, -rd), 0.0), 2.0);
      base += vec3(0.28, 0.38, 0.42) * fres * 0.34;

      /* Painted catchlights: they live on the eye surface, not as floating beads. */
      vec3 hq = headInv(rootInv(p));
      float side = hq.x < 0.0 ? -1.0 : 1.0;
      vec2 es = vec2(uPointer.x * 0.014, uPointer.y * 0.010) * uFollow;
      vec3 gp1 = vec3(0.152 * side + es.x, 0.884 + es.y, 1.012);
      vec3 gp2 = vec3(0.190 * side + es.x, 0.842 + es.y, 1.018);
      float openHere = uEyeOpen * (side < 0.0 ? mix(1.0, 0.06, uWink) : 1.0);
      float open = smoothstep(0.38, 0.62, openHere);
      float g1 = (1.0 - smoothstep(0.008, 0.016, length(hq - gp1))) * open;
      float g2 = (1.0 - smoothstep(0.003, 0.008, length(hq - gp2))) * open;
      base = mix(base, vec3(1.0, 0.995, 0.94), clamp(g1 + g2 * 0.85, 0.0, 1.0));
      return base;
    }

    vec3 shadeDark(vec3 p, vec3 n, vec3 rd, float faceMask) {
      vec3 hq = headInv(rootInv(p));
      float hoodMask = uHood * smoothstep(0.765, 0.820, hq.y) * smoothstep(1.035, 1.095, hq.z);
      vec3 base = mix(vec3(0.095, 0.085, 0.095), vec3(0.20, 0.10, 0.12), faceMask);
      base = mix(base, vec3(0.48, 0.14, 0.17), hoodMask * (0.20 + 0.50 * uExcite));
      float spec = pow(max(dot(reflect(rd, n), normalize(vec3(-0.48, 0.82, 0.56))), 0.0), 42.0);
      base += vec3(1.0, 0.86, 0.74) * spec * 0.55;
      return base;
    }

    vec3 shadeWhisker(vec3 p, vec3 n) {
      float ndl = clamp(dot(n, normalize(vec3(-0.48, 0.82, 0.56))), 0.0, 1.0);
      return vec3(0.95, 0.985, 1.0) * (0.70 + 0.30 * ndl);
    }

    void main() {
      vec3 worldRay=ray();
      vec3 ro=(eye-animal)*frame+vec3(0.,.52,0.);
      vec3 rd=worldRay*frame;
      vec2 hit=trace(ro,rd);
      if(hit.x<0.)discard;
      vec3 wp=eye+worldRay*hit.x;
      if(mirror>.5 && wp.y<0.)discard;
      #ifdef HAS_DEPTH
        vec4 clip=project(wp);
        gl_FragDepthEXT=.5+.5*clip.z/clip.w;
      #else
        if(mirror<.5 && wp.y<waves(wp.xz).x && swimming<.01)discard;
      #endif
      vec3 p=ro+rd*hit.x;
      #ifdef MOBILE_SCENE
        // Wave distortion blurs fine detail in the small reflection buffer.
        if(mirror>.5){
          vec3 tone=mix(uFur,uBelly,1.-smoothstep(.30,.54,p.y));
          gl_FragColor=vec4(tone*uLight*(.53+.35*smoothstep(.10,.85,p.y)),min(hit.x/64.,1.));
          return;
        }
      #endif
      vec3 n = calcNormal(p);
      vec3 col;

      if (hit.y < 0.5) {
        col = shadeFur(p, n, rd);
      } else if (hit.y < 1.5) {
        col = shadeEye(p, n, rd);
      } else if (hit.y < 2.5) {
        col = shadeDark(p, n, rd, smoothstep(0.78, 1.02, p.z));
      } else if (hit.y < 3.5) {
        col = shadeWhisker(p, n);
      } else {
        col = vec3(1.0, 0.99, 0.94);
      }

      col *= uLight * (0.67 + 0.33*smoothstep(0.09,0.34,mix(p.y,1.04-p.y,basking)));
      col = pow(clamp(col, 0.0, 1.0), vec3(0.95));
      vec3 wn=frame*n;
      float glint=pow(max(0.,dot(reflect(worldRay,wn),normalize(vec3(-.47,.79,.42)))),34.);
      col=mix(col,col*vec3(.81,.88,.91)+vec3(.55,.88,1.)*(.26*glint+.055),wet);
      float opacity=1.;
      if(swimming>.001 && mirror<.5){
        float submerged=max(0.,waves(wp.xz).x-wp.y);
        vec2 uv=wp.xz+wp.y*vec2(.73,.27);
        float lines=abs(sin(11.*uv.x+2.7*sin(5.*uv.y+clock))+cos(8.*uv.y-1.45*clock));
        float caustics=(1.-smoothstep(.0,.21,lines))*max(wn.y,0.);
        vec3 waterTint=mix(lagoon,deepWater,smoothstep(.22,1.58,submerged));
        vec3 below=mix(col*vec3(.57,.91,1.1),waterTint,.24)+vec3(.15,.29,.29)*caustics;
        col=mix(col,below,smoothstep(.0,.25,submerged));
        #ifndef HAS_DEPTH
          opacity=1.-.52*smoothstep(.0,.15,submerged);
        #endif
      }
      gl_FragColor = vec4(col, mirror>.5?min(hit.x/64.,1.):opacity);
    }
  `;

