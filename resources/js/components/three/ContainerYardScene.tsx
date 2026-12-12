import { Canvas, useFrame } from '@react-three/fiber';
import {
    Component,
    Suspense,
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
    type ReactNode,
} from 'react';
import * as THREE from 'three';
import { Pause, Play } from 'lucide-react';

function mix(a: number, b: number, t: number) {
    return a + (b - a) * THREE.MathUtils.clamp(t, 0, 1);
}
function ease(t: number) {
    t = THREE.MathUtils.clamp(t, 0, 1);
    return t * t * (3 - 2 * t);
}

function ShippingContainer({
    color = '#b85134',
    size = [4.8, 1.05, 1.12] as [number, number, number],
    ribbed = true,
}: {
    color?: string;
    size?: [number, number, number];
    ribbed?: boolean;
}) {
    const [length, height, width] = size;
    return (
        <group>
            <mesh castShadow receiveShadow>
                <boxGeometry args={size} />
                <meshStandardMaterial
                    color={color}
                    roughness={0.82}
                    metalness={0.35}
                />
            </mesh>
            {ribbed &&
                Array.from({ length: 23 }, (_, index) => (
                    <mesh
                        key={index}
                        position={[
                            -length / 2 + 0.12 + (index * (length - 0.24)) / 22,
                            0,
                            width / 2 + 0.008,
                        ]}
                    >
                        <boxGeometry args={[0.035, height * 0.91, 0.018]} />
                        <meshStandardMaterial
                            color="#192f43"
                            roughness={0.78}
                            metalness={0.5}
                        />
                    </mesh>
                ))}
            {ribbed &&
                Array.from({ length: 23 }, (_, index) => (
                    <mesh
                        key={`back-${index}`}
                        position={[
                            -length / 2 + 0.12 + (index * (length - 0.24)) / 22,
                            0,
                            -width / 2 - 0.008,
                        ]}
                    >
                        <boxGeometry args={[0.035, height * 0.91, 0.018]} />
                        <meshStandardMaterial
                            color="#192f43"
                            roughness={0.78}
                            metalness={0.5}
                        />
                    </mesh>
                ))}
            {[-1, 1].flatMap((x) =>
                [-1, 1].map((z) => (
                    <mesh
                        key={`${x}-${z}`}
                        position={[
                            x * (length / 2 - 0.07),
                            0,
                            z * (width / 2 + 0.025),
                        ]}
                    >
                        <boxGeometry args={[0.13, height + 0.06, 0.09]} />
                        <meshStandardMaterial
                            color="#d4d6d2"
                            metalness={0.65}
                            roughness={0.5}
                        />
                    </mesh>
                )),
            )}
            <mesh position={[0, height / 2 - 0.025, 0]}>
                <boxGeometry args={[length - 0.12, 0.06, width + 0.04]} />
                <meshStandardMaterial
                    color="#8997a0"
                    metalness={0.48}
                    roughness={0.6}
                />
            </mesh>
        </group>
    );
}

function Wheel({
    position,
    radius = 0.36,
}: {
    position: [number, number, number];
    radius?: number;
}) {
    return (
        <group position={position}>
            <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
                <cylinderGeometry args={[radius, radius, 0.23, 20]} />
                <meshStandardMaterial color="#20252a" roughness={0.9} />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry
                    args={[radius * 0.56, radius * 0.56, 0.24, 16]}
                />
                <meshStandardMaterial
                    color="#aab3b7"
                    metalness={0.7}
                    roughness={0.4}
                />
            </mesh>
        </group>
    );
}

function CraneModel({ timeRef }: { timeRef: React.MutableRefObject<number> }) {
    const upper = useRef<THREE.Group>(null);
    const boom = useRef<THREE.Group>(null);
    const cable = useRef<THREE.Mesh>(null);
    const hook = useRef<THREE.Group>(null);
    const load = useRef<THREE.Group>(null);
    const craneX = 3.05;
    const trailerTarget = { x: -2.3, z: -1.15 };

    useFrame(() => {
        const t = timeRef.current % 36;
        const lift =
            t < 2
                ? 0.78
                : t < 7
                  ? mix(0.78, 3.55, ease((t - 2) / 5))
                  : t < 21
                    ? 3.55
                    : t < 26
                      ? mix(3.55, 0.78, ease((t - 21) / 5))
                      : t < 32
                        ? 0.78
                        : mix(0.78, 3.55, ease((t - 32) / 4));
        const move =
            t < 7
                ? 0
                : t < 16
                  ? ease((t - 7) / 9)
                  : t < 26
                    ? 1
                    : t < 32
                      ? 1
                      : 1 - ease((t - 32) / 4);
        const returning = t >= 32;
        const px = mix(-4.55, trailerTarget.x, move);
        const pz = mix(1.65, trailerTarget.z, move);
        const landed = t >= 25 && t < 32;
        const y = landed ? 0.94 : lift;
        if (upper.current) upper.current.rotation.y = mix(-0.12, 0.21, move);
        if (boom.current) boom.current.rotation.z = mix(-0.53, -0.72, move);
        if (load.current) {
            load.current.position.set(px - craneX, y, pz - 1.6);
            load.current.visible = !(returning && t > 35.8);
        }
        const tipX = craneX - 5.5;
        const tipZ = mix(1.6, -1.15, move * 0.82);
        if (cable.current) {
            const length = Math.max(0.25, 6.45 - y);
            cable.current.position.set(
                tipX - craneX,
                y + length / 2 + 0.28,
                tipZ - 1.6,
            );
            cable.current.scale.set(0.035, length, 0.035);
        }
        if (hook.current) {
            hook.current.position.set(tipX - craneX, y + 0.32, tipZ - 1.6);
            hook.current.visible = !(landed || (t >= 29 && t < 32));
        }
    });

    return (
        <group position={[craneX, 0, 1.6]}>
            <group>
                <mesh position={[0, 0.62, 0]} castShadow>
                    <boxGeometry args={[3.5, 0.72, 1.55]} />
                    <meshStandardMaterial
                        color="#e4ae15"
                        roughness={0.55}
                        metalness={0.25}
                    />
                </mesh>
                <mesh position={[-0.76, 1.13, 0]} castShadow>
                    <boxGeometry args={[1.15, 0.84, 1.3]} />
                    <meshStandardMaterial
                        color="#d7e0e2"
                        metalness={0.48}
                        roughness={0.36}
                    />
                </mesh>
                <mesh position={[-0.78, 1.12, 0.67]}>
                    <boxGeometry args={[0.62, 0.52, 0.025]} />
                    <meshStandardMaterial
                        color="#233747"
                        metalness={0.58}
                        roughness={0.25}
                    />
                </mesh>
                {[-1.3, -0.35, 0.65, 1.35].flatMap((x) =>
                    [-0.83, 0.83].map((z) => (
                        <Wheel
                            key={`${x}-${z}`}
                            position={[x, 0.4, z]}
                            radius={x > 0.3 ? 0.39 : 0.33}
                        />
                    )),
                )}
                {[-1, 1].map((side) => (
                    <group key={side} position={[0.95, 0.35, side * 0.88]}>
                        <mesh
                            rotation={[0, 0, Math.PI / 2]}
                            position={[0.55, 0, 0]}
                        >
                            <cylinderGeometry args={[0.09, 0.09, 1.05, 12]} />
                            <meshStandardMaterial color="#272c30" />
                        </mesh>
                        <mesh position={[1.05, -0.31, 0]}>
                            <boxGeometry args={[0.4, 0.08, 0.32]} />
                            <meshStandardMaterial
                                color="#d5d7d3"
                                metalness={0.65}
                            />
                        </mesh>
                    </group>
                ))}
            </group>
            <group ref={upper}>
                <mesh position={[0, 1.25, 0]} castShadow>
                    <boxGeometry args={[1.72, 0.62, 1.2]} />
                    <meshStandardMaterial
                        color="#e4ad10"
                        metalness={0.3}
                        roughness={0.55}
                    />
                </mesh>
                <mesh position={[0.25, 1.77, 0.02]} castShadow>
                    <boxGeometry args={[0.84, 0.65, 0.93]} />
                    <meshStandardMaterial
                        color="#e9edf0"
                        metalness={0.45}
                        roughness={0.32}
                    />
                </mesh>
                <mesh position={[0.25, 1.78, 0.5]}>
                    <boxGeometry args={[0.55, 0.43, 0.02]} />
                    <meshStandardMaterial
                        color="#223849"
                        metalness={0.58}
                        roughness={0.2}
                    />
                </mesh>
                <group ref={boom} position={[-0.05, 1.55, 0]}>
                    <mesh position={[0, 3.1, 0]} castShadow>
                        <boxGeometry args={[0.52, 6.2, 0.56]} />
                        <meshStandardMaterial
                            color="#e6b31a"
                            roughness={0.5}
                            metalness={0.32}
                        />
                    </mesh>
                    <mesh position={[0, 5.88, 0]} castShadow>
                        <boxGeometry args={[0.37, 2.1, 0.4]} />
                        <meshStandardMaterial
                            color="#273947"
                            roughness={0.48}
                            metalness={0.65}
                        />
                    </mesh>
                    <mesh position={[0, 7.03, 0]}>
                        <boxGeometry args={[0.18, 0.45, 0.18]} />
                        <meshStandardMaterial color="#e4ad10" metalness={0.4} />
                    </mesh>
                </group>
            </group>
            <mesh ref={cable} castShadow>
                <cylinderGeometry args={[1, 1, 1, 8]} />
                <meshStandardMaterial
                    color="#222a30"
                    metalness={0.45}
                    roughness={0.52}
                />
            </mesh>
            <group ref={hook}>
                <mesh position={[0, -0.12, 0]}>
                    <boxGeometry args={[0.28, 0.27, 0.3]} />
                    <meshStandardMaterial
                        color="#e4ad10"
                        metalness={0.5}
                        roughness={0.48}
                    />
                </mesh>
                <mesh position={[0, -0.34, 0]}>
                    <torusGeometry
                        args={[0.15, 0.045, 8, 14, Math.PI * 1.45]}
                    />
                    <meshStandardMaterial color="#202831" metalness={0.6} />
                </mesh>
            </group>
            <group ref={load}>
                <ShippingContainer />
                {[-1, 1].map((side) => (
                    <mesh
                        key={side}
                        position={[0, 0.82, side * 0.48]}
                        rotation={[side * 0.12, 0, 0]}
                    >
                        <cylinderGeometry args={[0.025, 0.025, 1.25, 6]} />
                        <meshStandardMaterial
                            color="#202b36"
                            metalness={0.75}
                        />
                    </mesh>
                ))}
            </group>
        </group>
    );
}

function Truck() {
    return (
        <group position={[-3.8, 0, -1.15]}>
            <mesh position={[-1.65, 1.08, 0]} castShadow>
                <boxGeometry args={[1.55, 1.5, 1.38]} />
                <meshStandardMaterial
                    color="#e8ecee"
                    roughness={0.43}
                    metalness={0.18}
                />
            </mesh>
            <mesh position={[-1.35, 1.62, 0]} castShadow>
                <boxGeometry args={[0.8, 0.55, 1.34]} />
                <meshStandardMaterial color="#e8ecee" roughness={0.4} />
            </mesh>
            <mesh position={[-1.23, 1.55, 0.7]}>
                <boxGeometry args={[0.58, 0.48, 0.025]} />
                <meshStandardMaterial
                    color="#334b5d"
                    roughness={0.22}
                    metalness={0.45}
                />
            </mesh>
            <mesh position={[-1.15, 0.34, 0]} castShadow>
                <boxGeometry args={[3.6, 0.22, 1.0]} />
                <meshStandardMaterial
                    color="#313b43"
                    metalness={0.58}
                    roughness={0.54}
                />
            </mesh>
            {[-2.25, -1.25, 0.5, 1.45].flatMap((x) =>
                [-0.72, 0.72].map((z) => (
                    <Wheel
                        key={`${x}-${z}`}
                        position={[x, 0.36, z]}
                        radius={0.34}
                    />
                )),
            )}
            {[0.1, 1, 1.9].map((x) => (
                <mesh key={x} position={[x, 0.65, 0]}>
                    <boxGeometry args={[0.12, 0.35, 0.98]} />
                    <meshStandardMaterial
                        color="#adb7ba"
                        metalness={0.72}
                        roughness={0.42}
                    />
                </mesh>
            ))}
            {[-1, 1].map((side) => (
                <mesh key={side} position={[0.8, 0.72, side * 0.54]}>
                    <boxGeometry args={[2.65, 0.08, 0.08]} />
                    <meshStandardMaterial color="#d4d7d4" metalness={0.72} />
                </mesh>
            ))}
            {[0.2, 1.4].map((x) => (
                <mesh key={x} position={[x, 0.8, 0]}>
                    <boxGeometry args={[0.08, 0.08, 1.12]} />
                    <meshStandardMaterial color="#c8cece" metalness={0.72} />
                </mesh>
            ))}
        </group>
    );
}

function YardContainers() {
    const rows = useMemo(
        () =>
            [
                [-9.1, -5.2, 0, '#255675'],
                [-4.6, -5.2, 0, '#994733'],
                [0, -5.2, 0, '#2e6082'],
                [4.6, -5.2, 0, '#8d4034'],
                [9.1, -5.2, 0, '#284e6e'],
                [-9.1, -5.2, 1.18, '#315f7d'],
                [-4.6, -5.2, 1.18, '#2e5070'],
                [4.6, -5.2, 1.18, '#305d7b'],
                [9.1, -5.2, 1.18, '#a5523a'],
                [-8, -9.5, 0, '#954a35'],
                [-3.4, -9.5, 0, '#2b5b7b'],
                [1.2, -9.5, 0, '#a25239'],
                [5.8, -9.5, 0, '#285475'],
            ] as const,
        [],
    );
    return (
        <group>
            {rows.map(([x, z, y, color], index) => (
                <group
                    key={index}
                    position={[x, y + 0.65, z]}
                    scale={[1, 1.18, 1]}
                >
                    <ShippingContainer
                        color={color}
                        size={[4.45, 1.1, 1.18]}
                        ribbed={false}
                    />
                </group>
            ))}
        </group>
    );
}

function Yard({ timeRef }: { timeRef: React.MutableRefObject<number> }) {
    return (
        <>
            <color attach="background" args={['#83b9e1']} />
            <fog attach="fog" args={['#abcbdc', 24, 48]} />
            <ambientLight intensity={1.05} />
            <directionalLight
                position={[-5, 12, 8]}
                intensity={3.1}
                castShadow
                shadow-mapSize-width={1024}
                shadow-mapSize-height={1024}
            />
            <mesh
                rotation={[-Math.PI / 2, 0, 0]}
                position={[0, -0.12, 0]}
                receiveShadow
            >
                <planeGeometry args={[80, 80]} />
                <meshStandardMaterial color="#797f7d" roughness={0.9} />
            </mesh>
            {[-3, 0.5, 4].map((z) => (
                <mesh
                    key={z}
                    rotation={[-Math.PI / 2, 0, 0]}
                    position={[0, -0.1, z]}
                >
                    <planeGeometry args={[0.12, 80]} />
                    <meshStandardMaterial color="#e8c851" roughness={0.8} />
                </mesh>
            ))}
            <YardContainers />
            <Truck />
            <CraneModel timeRef={timeRef} />
            <mesh position={[0, 8, -19]}>
                <boxGeometry args={[70, 0.5, 0.5]} />
                <meshStandardMaterial color="#7f8c90" roughness={0.75} />
            </mesh>
        </>
    );
}

export default function ContainerYardScene({
    image = '/images/home/hero-yard.webp',
}: {
    image?: string;
}) {
    const [reduced, setReduced] = useState(false);
    const [playing, setPlaying] = useState(true);
    const [visible, setVisible] = useState(true);
    const [failed, setFailed] = useState(false);
    const timeRef = useRef(0);
    const fail = useCallback(() => setFailed(true), []);
    useEffect(() => {
        const query = window.matchMedia('(prefers-reduced-motion: reduce)');
        const update = () => setReduced(query.matches);
        update();
        query.addEventListener('change', update);
        return () => query.removeEventListener('change', update);
    }, []);
    useEffect(() => {
        const hero = document.querySelector('.home-hero, .apx-hero');
        if (!hero || !('IntersectionObserver' in window)) return;
        const observer = new IntersectionObserver(
            ([entry]) => setVisible(entry.isIntersecting),
            { threshold: 0.05 },
        );
        observer.observe(hero);
        return () => observer.disconnect();
    }, []);

    if (reduced || failed)
        return (
            <div
                className="hero-static-image"
                style={{ backgroundImage: `url('${image}')` }}
                aria-hidden="true"
            />
        );

    return (
        <>
            <div
                className="hero-static-image"
                style={{ backgroundImage: `url('${image}')` }}
                aria-hidden="true"
            />
            <SceneBoundary onError={fail}>
                <Canvas
                    className="yard-canvas"
                    frameloop={playing && visible ? 'always' : 'never'}
                    shadows
                    dpr={[1, 1.25]}
                    camera={{ position: [0, 9.5, 18], fov: 44 }}
                    gl={{ antialias: false, powerPreference: 'low-power' }}
                    onCreated={({ gl }) => {
                        gl.setClearColor('#83b9e1', 1);
                    }}
                >
                    <Suspense fallback={null}>
                        <TimeDriver
                            timeRef={timeRef}
                            playing={playing && visible}
                        />
                        <Yard timeRef={timeRef} />
                    </Suspense>
                </Canvas>
            </SceneBoundary>
            <button
                className="scene-toggle"
                onClick={() => setPlaying(!playing)}
                aria-label={
                    playing
                        ? 'Pause animated container yard scene'
                        : 'Play animated container yard scene'
                }
            >
                {playing ? <Pause size={15} /> : <Play size={15} />}
                {playing ? 'Pause scene' : 'Play scene'}
            </button>
            <SceneErrors onError={fail} />
        </>
    );
}

class SceneBoundary extends Component<
    { children: ReactNode; onError: () => void },
    { failed: boolean }
> {
    state = { failed: false };
    static getDerivedStateFromError() {
        return { failed: true };
    }
    componentDidCatch() {
        this.props.onError();
    }
    render() {
        return this.state.failed ? null : this.props.children;
    }
}

function TimeDriver({
    timeRef,
    playing,
}: {
    timeRef: React.MutableRefObject<number>;
    playing: boolean;
}) {
    useFrame((_, delta) => {
        if (playing) timeRef.current += Math.min(delta, 0.05);
    });
    return null;
}

function SceneErrors({ onError }: { onError: () => void }) {
    useEffect(() => {
        const onContextLost = (event: Event) => {
            event.preventDefault();
            onError();
        };
        const canvas = document.querySelector('.yard-canvas canvas');
        canvas?.addEventListener('webglcontextlost', onContextLost);
        return () =>
            canvas?.removeEventListener('webglcontextlost', onContextLost);
    }, [onError]);
    return null;
}
