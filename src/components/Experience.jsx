import {
  CameraControls,
  Environment,
  Gltf,
  OrbitControls,
} from "@react-three/drei";
import { button, useControls } from "leva";
import { useEffect } from "react";
import { useRef } from "react";
import { degToRad } from "three/src/math/MathUtils";
import { sections } from "./UI";
import { useState } from "react";

const cameraPositions = {
  intro: [
    0.7008323747312918, -0.030396749000159564, 1.098750049451975,
    -0.26464300920722295, 0.009454364069166842, 0.0032469232695914937,
  ],
  titanium: [
    -0.17689578416540544, -0.6670713590162316, 0.9701450665593547,
    0.0004979571559341747, -0.04979035570486748, -0.030622792260689632,
  ],
  camera: [
    -0.39076974610849785, 0.19619979100747897, 0.6046678330452876,
    -0.01284543628144974, 0.15521076671308381, -0.086599214779848,
  ],
  "action-button": [
    -0.7244761196117877, -0.22686992975791012, 0.19505270086929338,
    -0.006644796684453942, 0.0005244695187395229, -0.04024922109850748,
  ],
};
const mobileCameraPositions = {
  intro: [
    -1.1385088687379892, -0.13612134612835658, 1.3381449485073942,
    -0.0019218476281615085, -0.019632246464165167, -0.04426206464749791,
  ],
  titanium: [
    0.6091482195714146, -0.172120678365224, 0.9835866703138334,
    0.0004979571559341747, -0.04979035570486748, -0.030622792260689632,
  ],
  camera: [
    -0.39076974610849785, 0.19619979100747897, 0.6046678330452876,
    -0.01284543628144974, 0.15521076671308381, -0.086599214779848,
  ],
  "action-button": [
    -0.7244761196117877, -0.22686992975791012, 0.19505270086929338,
    -0.006644796684453942, 0.0005244695187395229, -0.04024922109850748,
  ],
};

export const Experience = ({ section }) => {
  const camera = useRef();
  const box = useRef();

  useControls("dolly", {
    in: button(() => camera.current.dolly(1, true)),
    out: button(() => camera.current.dolly(-1, true)),
  });
  useControls("truck", {
    up: button(() => camera.current.truck(0, 1, true)),
    down: button(() => camera.current.truck(0, -1, true)),
    left: button(() => camera.current.truck(1, 0, true)),
    right: button(() => camera.current.truck(-1, 0, true)),
  });
  useControls("rotate", {
    up: button(() => camera.current.rotate(0, 1, true)),
    down: button(() => camera.current.rotate(0, -1, true)),
    left: button(() => camera.current.rotate(1, 0, true)),
    right: button(() => camera.current.rotate(-1, 0, true)),
  });

  useControls("fit", {
    fit: button(() => camera.current.fitToBox(box.current, true)),
  });
  useControls("get", {
    getLookAt: button(() => {
      const position = camera.current.getPosition();
      const target = camera.current.getTarget();
      console.log([...position, ...target]);
    }),
  });

  const [isIntro, setIsIntro] = useState(true);

  const intro = async () => {
    camera.current.setLookAt(0, 0, 5, 0, 0, 0, false);
    await camera.current.dolly(3, true);
    await camera.current.rotate(degToRad(45), degToRad(25), true);
    setIsIntro(false);
    // playTransition();
  };

  const playTransition = () => {
    if (window.innerWidth < 900) {
      camera.current.setLookAt(
        ...mobileCameraPositions[sections[section]],
        true
      );
    } else {
      camera.current.setLookAt(...cameraPositions[sections[section]], true);
    }
  };

  useEffect(() => {
    intro();
  }, []);

  useEffect(() => {
    if (isIntro) {
      return;
    }
    playTransition();
  }, [section]);

  return (
    <>
      {/* <OrbitControls /> */}
      <CameraControls ref={camera}
      mouseButtons={{
        left : 0,
        right : 0,
        middle : 0,
        wheel : 0
      }}
      touches={{
        one : 0,
        two : 0,
        three : 0
      }}
      />
      <mesh ref={box} visible={false}>
        <boxGeometry args={[0.55, 0.55, 0.55]} />
        <meshNormalMaterial wireframe />
      </mesh>
      <Gltf
        position={[0, 0, 0]}
        scale={0.15}
        rotation-y={Math.PI}
        src="models/iphone_17_pro.glb"
        // "Apple iPhone 15 Pro Max Black" (https://skfb.ly/oLpPT) by polyman is licensed under Creative Commons Attribution (http://creativecommons.org/licenses/by/4.0/).
      />
      <group rotation-y={Math.PI}>
        <Environment preset="warehouse" blur />
      </group>
    </>
  );
};
