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
    const { RoomEnvironment } = await import("three/addons/environments/RoomEnvironment.js");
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
    renderer.toneMappingExposure = 1;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.setAttribute("aria-hidden", "true");
    mount.appendChild(renderer.domElement);

    const roomEnvironment = new RoomEnvironment();
    const environmentGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = environmentGenerator.fromScene(roomEnvironment, 0.04).texture;
    roomEnvironment.dispose();
    environmentGenerator.dispose();

    scene.add(new THREE.HemisphereLight(0xe4e8e4, 0x171b18, 1.25));

    const keyLight = new THREE.DirectionalLight(0xfff4df, 3);
    keyLight.position.set(4, 9, 6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xd8e4e0, 1.6);
    fillLight.position.set(-6, 4, -4);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0x8db6bc, 3, 14);
    rimLight.position.set(-3, 3, 5);
    scene.add(rimLight);

    const assembly = new THREE.Group();
    assembly.rotation.set(-0.15, -0.3, 0);
    scene.add(assembly);

    const materials = {
      board: new THREE.MeshStandardMaterial({ color: 0x1b2922, roughness: 0.86, metalness: 0.04 }),
      edge: new THREE.MeshStandardMaterial({ color: 0x373c39, roughness: 0.42, metalness: 0.68 }),
      dark: new THREE.MeshStandardMaterial({ color: 0x191c1b, roughness: 0.52, metalness: 0.28 }),
      metal: new THREE.MeshStandardMaterial({ color: 0xaeb4b0, roughness: 0.34, metalness: 0.72 }),
      silver: new THREE.MeshStandardMaterial({ color: 0xc3c8c4, roughness: 0.3, metalness: 0.7 }),
      gold: new THREE.MeshStandardMaterial({ color: 0xb58a45, roughness: 0.48, metalness: 0.66 }),
      fanBlade: new THREE.MeshStandardMaterial({ color: 0x737c78, roughness: 0.38, metalness: 0.52 }),
      cyan: new THREE.MeshStandardMaterial({
        color: 0x719b98,
        roughness: 0.48,
        metalness: 0.42,
      }),
      amber: new THREE.MeshStandardMaterial({
        color: 0xc2a66b,
        roughness: 0.5,
        metalness: 0.38,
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

    const board = new THREE.Mesh(
      new THREE.RoundedBoxGeometry(7, 0.24, 4.8, 3, 0.1),
      materials.board,
    );
    board.castShadow = true;
    board.receiveShadow = true;
    assembly.add(board);
    const boardEdges = new THREE.EdgesGeometry(board.geometry);
    const boardOutline = new THREE.LineSegments(
      boardEdges,
      new THREE.LineBasicMaterial({ color: 0x829382, transparent: true, opacity: 0.62 }),
    );
    boardOutline.position.copy(board.position);
    assembly.add(boardOutline);

    const traceMaterial = new THREE.LineBasicMaterial({
      color: 0x607b68,
      transparent: true,
      opacity: 0.42,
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
    addCylinder(fanRotor, 0.22, 0.22, 0.1, [0, 0.04, 0], materials.dark, 32);
    addCylinder(fanRotor, 0.11, 0.11, 0.12, [0, 0.095, 0], materials.edge, 24);
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(-0.12, 0.12);
    bladeShape.quadraticCurveTo(0.02, 0.18, 0.32, 0.68);
    bladeShape.quadraticCurveTo(0.38, 0.78, 0.27, 0.76);
    bladeShape.quadraticCurveTo(0.01, 0.59, -0.16, 0.34);
    bladeShape.quadraticCurveTo(-0.2, 0.2, -0.12, 0.12);
    const bladeGeometry = new THREE.ExtrudeGeometry(bladeShape, {
      depth: 0.035,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.018,
      bevelThickness: 0.012,
    });
    bladeGeometry.rotateX(-Math.PI / 2);
    for (let blade = 0; blade < 7; blade += 1) {
      const bladeMesh = new THREE.Mesh(bladeGeometry, materials.fanBlade);
      bladeMesh.position.y = 0.035;
      bladeMesh.rotation.y = (blade * Math.PI * 2) / 7;
      bladeMesh.castShadow = true;
      fanRotor.add(bladeMesh);
    }

    for (let stick = 0; stick < 4; stick += 1) {
      const x = 1.18 + stick * 0.38;
      addBox(assembly, [0.13, 0.12, 1.65], [x, 0.22, 0.05], materials.edge);
      addBox(assembly, [0.11, 0.58, 1.42], [x, 0.55, 0.05], materials.dark);
      addBox(assembly, [0.12, 0.035, 1.22], [x, 0.86, 0.05], stick % 2 ? materials.metal : materials.edge, { castShadow: false });
      for (let chip = 0; chip < 4; chip += 1) {
        addBox(assembly, [0.025, 0.16, 0.22], [x + 0.067, 0.56, -0.48 + chip * 0.36], materials.dark);
      }
    }

    [-1.05, -1.7, -2.35].forEach((x, index) => {
      addBox(assembly, [0.13, 0.1, 3.55], [x, 0.22, 0.38], materials.dark);
      addBox(assembly, [0.035, 0.035, 3.25], [x + 0.08, 0.28, 0.38], index === 1 ? materials.gold : materials.edge);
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
