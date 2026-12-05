import { useEffect, useRef, useState } from "react";
import "./HardwareShowcase.css";

const HardwareShowcase = () => {
  const mountRef = useRef(null);
  const [rendererUnavailable, setRendererUnavailable] = useState(false);
  const [autoRotate, setAutoRotate] = useState(() => (
    typeof window === "undefined"
      || !window.matchMedia
      || !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ));
  const autoRotateRef = useRef(autoRotate);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;
    if (!window.WebGLRenderingContext && !window.WebGL2RenderingContext) {
      setRendererUnavailable(true);
      return undefined;
    }

    let disposed = false;
    let cleanupScene;
    const initializeScene = async () => {
    const THREE = await import("three");
    if (disposed) return undefined;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(8, 7.4, 9.5);
    camera.lookAt(0, 0.25, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.domElement.setAttribute("aria-hidden", "true");
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0xd0d0d0, 0x131313, 2.1));

    const keyLight = new THREE.DirectionalLight(0xe5e5e5, 3.5);
    keyLight.position.set(4, 9, 6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    scene.add(keyLight);

    const greenLight = new THREE.PointLight(0x4ade80, 14, 12);
    greenLight.position.set(-4, 3, -2);
    scene.add(greenLight);

    const yellowLight = new THREE.PointLight(0xfacc15, 11, 10);
    yellowLight.position.set(3, 2, 4);
    scene.add(yellowLight);

    const assembly = new THREE.Group();
    assembly.rotation.set(-0.15, -0.3, 0);
    scene.add(assembly);

    const materials = {
      board: new THREE.MeshStandardMaterial({ color: 0x1b241b, roughness: 0.58, metalness: 0.34 }),
      edge: new THREE.MeshStandardMaterial({ color: 0x3c3e3c, roughness: 0.32, metalness: 0.82 }),
      dark: new THREE.MeshStandardMaterial({ color: 0x151615, roughness: 0.34, metalness: 0.62 }),
      metal: new THREE.MeshStandardMaterial({ color: 0xa9ada9, roughness: 0.26, metalness: 0.84 }),
      silver: new THREE.MeshStandardMaterial({ color: 0xd5d5d5, roughness: 0.22, metalness: 0.8 }),
      gold: new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.36, metalness: 0.72 }),
      cyan: new THREE.MeshStandardMaterial({
        color: 0x86efac,
        emissive: 0x16a34a,
        emissiveIntensity: 1.15,
        roughness: 0.25,
        metalness: 0.35,
      }),
      amber: new THREE.MeshStandardMaterial({
        color: 0xfde68a,
        emissive: 0xca8a04,
        emissiveIntensity: 1.1,
        roughness: 0.25,
        metalness: 0.3,
      }),
    };

    const addBox = (parent, size, position, material, options = {}) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
      mesh.position.set(...position);
      mesh.castShadow = options.castShadow !== false;
      mesh.receiveShadow = true;
      if (options.rotation) mesh.rotation.set(...options.rotation);
      parent.add(mesh);
      return mesh;
    };

    const board = addBox(assembly, [7, 0.24, 4.8], [0, 0, 0], materials.board);
    const boardEdges = new THREE.EdgesGeometry(board.geometry);
    const boardOutline = new THREE.LineSegments(
      boardEdges,
      new THREE.LineBasicMaterial({ color: 0x829382, transparent: true, opacity: 0.62 }),
    );
    boardOutline.position.copy(board.position);
    assembly.add(boardOutline);

    const traceMaterial = new THREE.LineBasicMaterial({
      color: 0x4ade80,
      transparent: true,
      opacity: 0.52,
    });
    const traces = [
      [[-2.7, 0.125, -1.7], [-2.2, 0.125, -1.7], [-1.9, 0.125, -1.25], [-0.95, 0.125, -1.25]],
      [[-2.8, 0.125, -1.25], [-2.05, 0.125, -1.25], [-1.75, 0.125, -0.95]],
      [[-2.8, 0.125, 1.45], [-1.55, 0.125, 1.45], [-1.1, 0.125, 1.05]],
      [[2.55, 0.125, -1.7], [2.05, 0.125, -1.7], [1.65, 0.125, -1.2], [0.95, 0.125, -1.2]],
      [[2.6, 0.125, 1.75], [1.6, 0.125, 1.75], [1.2, 0.125, 1.25]],
      [[-1.6, 0.125, -2], [-1.6, 0.125, -1.2], [-1.05, 0.125, -0.9]],
      [[1.9, 0.125, -2], [1.9, 0.125, -1.4], [1.35, 0.125, -0.95]],
      [[-2.55, 0.125, 1.9], [-2.55, 0.125, 0.9], [-1.9, 0.125, 0.45]],
      [[2.65, 0.125, 0.95], [2.05, 0.125, 0.95], [1.72, 0.125, 0.35]],
      [[-1.9, 0.125, 2], [-1.9, 0.125, 1.4], [-1.2, 0.125, 1.15]],
      [[0.35, 0.125, -2.1], [0.35, 0.125, -1.25], [0.75, 0.125, -0.95]],
      [[0.4, 0.125, 2.1], [0.4, 0.125, 1.4], [0.8, 0.125, 1]],
    ];
    traces.forEach((points) => {
      const geometry = new THREE.BufferGeometry().setFromPoints(
        points.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
      );
      assembly.add(new THREE.Line(geometry, traceMaterial));
    });

    const addCylinder = (parent, radiusTop, radiusBottom, height, position, material, segments = 20) => {
      const mesh = new THREE.Mesh(
        new THREE.CylinderGeometry(radiusTop, radiusBottom, height, segments),
        material,
      );
      mesh.position.set(...position);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    };

    [-1, 1].forEach((x) => [-1, 1].forEach((z) => {
      addCylinder(assembly, 0.11, 0.11, 0.04, [x * 3.18, 0.15, z * 2.08], materials.edge, 24);
      addCylinder(assembly, 0.045, 0.045, 0.045, [x * 3.18, 0.18, z * 2.08], materials.dark, 16);
    }));

    addBox(assembly, [1.7, 0.14, 1.7], [0, 0.19, 0], materials.edge);
    addBox(assembly, [1.48, 0.16, 1.48], [0, 0.33, 0], materials.dark);
    addBox(assembly, [1.2, 0.22, 1.2], [0, 0.49, 0], materials.silver);
    addBox(assembly, [0.94, 0.025, 0.94], [0, 0.615, 0], materials.metal, { castShadow: false });

    const cooler = new THREE.Group();
    cooler.position.set(0, 0.66, 0);
    assembly.add(cooler);
    addCylinder(cooler, 0.91, 0.91, 0.12, [0, 0.08, 0], materials.dark, 48);
    addCylinder(cooler, 0.81, 0.81, 0.055, [0, 0.16, 0], materials.edge, 48);

    const fanRotor = new THREE.Group();
    fanRotor.position.y = 0.2;
    cooler.add(fanRotor);
    addCylinder(fanRotor, 0.22, 0.22, 0.1, [0, 0.04, 0], materials.metal, 32);
    addCylinder(fanRotor, 0.1, 0.1, 0.11, [0, 0.095, 0], materials.cyan, 24);
    for (let blade = 0; blade < 7; blade += 1) {
      const bladeMesh = addBox(
        fanRotor,
        [0.17, 0.045, 0.51],
        [0, 0.04, 0.43],
        blade % 2 === 0 ? materials.edge : materials.metal,
      );
      bladeMesh.rotation.y = (blade * Math.PI * 2) / 7 + 0.35;
    }

    for (let stick = 0; stick < 4; stick += 1) {
      const z = -1.38 + stick * 0.76;
      addBox(assembly, [0.22, 0.12, 0.62], [1.32, 0.23, z], materials.edge);
      addBox(assembly, [0.14, 0.52, 0.54], [1.32, 0.52, z], stick % 2 ? materials.dark : materials.edge);
      addBox(assembly, [0.17, 0.035, 0.45], [1.32, 0.8, z], materials.cyan, { castShadow: false });
    }

    [-0.95, 0.1, 1.15].forEach((z, index) => {
      addBox(assembly, [3.8, 0.11, 0.14], [-0.15, 0.22, z], materials.dark);
      addBox(assembly, [3.1, 0.035, 0.045], [-0.25, 0.29, z], index === 1 ? materials.cyan : materials.gold);
    });

    addBox(assembly, [0.48, 0.14, 1.8], [-1.78, 0.19, 0.2], materials.edge);
    addBox(assembly, [0.32, 0.09, 1.45], [-1.78, 0.3, 0.2], materials.dark);
    addBox(assembly, [0.2, 0.035, 1.05], [-1.78, 0.36, 0.2], materials.gold);

    for (let capacitor = 0; capacitor < 6; capacitor += 1) {
      const z = -1.68 + capacitor * 0.55;
      addCylinder(assembly, 0.13, 0.13, 0.29, [-2.63, 0.32, z], materials.edge);
      addCylinder(assembly, 0.085, 0.085, 0.3, [-2.63, 0.34, z], capacitor % 2 ? materials.silver : materials.dark);
      addCylinder(assembly, 0.092, 0.092, 0.025, [-2.63, 0.505, z], materials.gold);
    }

    for (let fin = 0; fin < 7; fin += 1) {
      addBox(assembly, [0.1, 0.42, 0.72], [-2.15 + fin * 0.16, 0.38, -1.33], materials.metal);
    }

    for (let port = 0; port < 5; port += 1) {
      addBox(assembly, [0.2, 0.27, 0.3], [-3.24, 0.22, -1.55 + port * 0.62], port % 2 ? materials.edge : materials.dark);
      addBox(assembly, [0.22, 0.06, 0.16], [-3.24, 0.22, -1.55 + port * 0.62], port === 2 ? materials.cyan : materials.metal, { castShadow: false });
    }

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(200, 200),
      new THREE.ShadowMaterial({ opacity: 0.28 }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.2;
    floor.receiveShadow = true;
    scene.add(floor);

    let frameId;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    const motionPreference = window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;
    let rotateEnabled = !motionPreference?.matches;
    const handleMotionPreference = (event) => {
      if (event.matches) {
        rotateEnabled = false;
        autoRotateRef.current = false;
        setAutoRotate(false);
      }
    };
    motionPreference?.addEventListener("change", handleMotionPreference);
    const resize = () => {
      const { width, height } = mount.getBoundingClientRect();
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.position.set(8, 7.4, width < 500 ? 11 : 9.5);
      camera.lookAt(0, 0.25, 0);
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    const pointerDown = (event) => {
      isDragging = true;
      lastX = event.clientX;
      lastY = event.clientY;
      renderer.domElement.setPointerCapture(event.pointerId);
    };
    const pointerMove = (event) => {
      if (!isDragging) return;
      assembly.rotation.y += (event.clientX - lastX) * 0.009;
      assembly.rotation.x = THREE.MathUtils.clamp(
        assembly.rotation.x + (event.clientY - lastY) * 0.006,
        -0.65,
        0.35,
      );
      lastX = event.clientX;
      lastY = event.clientY;
    };
    const pointerUp = () => {
      isDragging = false;
    };
    renderer.domElement.addEventListener("pointerdown", pointerDown);
    renderer.domElement.addEventListener("pointermove", pointerMove);
    renderer.domElement.addEventListener("pointerup", pointerUp);
    renderer.domElement.addEventListener("pointercancel", pointerUp);

    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    if (observer) {
      observer.observe(mount);
    } else {
      window.addEventListener("resize", resize);
    }
    resize();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (rotateEnabled && !isDragging) assembly.rotation.y += 0.0016;
      if (!motionPreference?.matches) fanRotor.rotation.y += 0.065;
      renderer.render(scene, camera);
    };
    animate();

    mount.rotateAssembly = (enabled) => {
      rotateEnabled = enabled;
    };
    mount.resetAssembly = () => {
      assembly.rotation.set(-0.15, -0.3, 0);
    };
    mount.rotateAssembly(autoRotateRef.current);

    return () => {
      cancelAnimationFrame(frameId);
      observer?.disconnect();
      if (!observer) window.removeEventListener("resize", resize);
      motionPreference?.removeEventListener("change", handleMotionPreference);
      renderer.domElement.removeEventListener("pointerdown", pointerDown);
      renderer.domElement.removeEventListener("pointermove", pointerMove);
      renderer.domElement.removeEventListener("pointerup", pointerUp);
      renderer.domElement.removeEventListener("pointercancel", pointerUp);
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const objectMaterials = Array.isArray(object.material) ? object.material : [object.material];
          objectMaterials.forEach((material) => material.dispose());
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
      delete mount.rotateAssembly;
      delete mount.resetAssembly;
    };
    };

    initializeScene().then((cleanup) => {
      if (disposed) {
        cleanup?.();
      } else {
        cleanupScene = cleanup;
      }
    }).catch((error) => {
      if (!disposed) {
        console.error("Unable to initialize the interactive hardware viewer.", error);
        setRendererUnavailable(true);
      }
    });

    return () => {
      disposed = true;
      cleanupScene?.();
    };
  }, []);

  const toggleRotation = () => {
    const nextRotation = !autoRotate;
    autoRotateRef.current = nextRotation;
    setAutoRotate(nextRotation);
    mountRef.current?.rotateAssembly(nextRotation);
  };

  const resetView = () => {
    mountRef.current?.resetAssembly();
  };

  return (
    <div className="hardware-showcase">
      <div className="hardware-showcase-heading">
        <span className="hardware-live-indicator"><span /> LIVE RENDER</span>
        <span className="hardware-model-label">ATX // SYSTEM BOARD 01</span>
      </div>
      <div className="hardware-canvas-wrap">
        <div ref={mountRef} className="hardware-canvas" aria-label="Interactive 3D motherboard. Drag to rotate.">
          {rendererUnavailable && (
            <div className="hardware-renderer-fallback" role="status">
              Enable WebGL to explore this interactive 3D assembly.
            </div>
          )}
        </div>
        <div className="hardware-axis hardware-axis-x">X — I/O BUS</div>
        <div className="hardware-axis hardware-axis-y">Z — MEMORY CHANNEL</div>
      </div>
      <div className="hardware-control-row">
        <span className="hardware-drag-hint">DRAG TO INSPECT ASSEMBLY</span>
        <div className="hardware-controls">
          <button type="button" onClick={toggleRotation} aria-pressed={autoRotate}>
            {autoRotate ? "PAUSE ROTATION" : "RESUME ROTATION"}
          </button>
          <button type="button" onClick={resetView}>RESET VIEW</button>
        </div>
      </div>
    </div>
  );
};

export default HardwareShowcase;
