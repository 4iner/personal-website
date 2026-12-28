import * as React from 'react';
import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import Layout from '../components/Layout';
import Seo from '../components/seo';
import SkillCard from '../components/SkillCard';
import styled from '../components/styled';

const PageTitle = styled('h1')`
    font-size: 2rem;
    margin-bottom: 1rem;
    background: linear-gradient(120deg, ${props => props.theme.color.accent}, ${props => props.theme.color.textLight});
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
`;

const skills = [
    { 
        name: 'Java', 
        points: [
            'Enterprise development with Spring Boot and GraphQL APIs',
            'Built data archiving solutions and customer management systems',
            'Developed secure, high-performance backend services',
            'Experience with microservices architecture and integration pipelines',
        ]
    },
    { 
        name: 'React', 
        points: [
            'Frontend development with React and Redux',
            'Built real-time dashboards and modern user interfaces',
            'Complex state management for enterprise applications',
            'Implemented responsive designs and interactive features',
        ]
    },
    { 
        name: 'Python', 
        points: [
            'Created automated testing frameworks and CLI tools',
            'Developed integration tests and data processing pipelines',
        ]
    },
    { 
        name: 'Cloud & DevOps', 
        points: [
            'AWS infrastructure management and deployment',
            'Kubernetes orchestration and Helm chart development',
            'Implemented backup and recovery procedures',
            'High availability system design and maintenance',
        ]
    },
    { 
        name: 'C# & .NET', 
        points: [
            'Full-stack development with ASP.NET Core',
            'Built WPF applications using MVVM pattern',
            'Developed real-time log viewing systems',
            'Improved a record linkage software with additional features and bug fixes',
        ]
    },
    { 
        name: 'Integration', 
        points: [
            'HR system integrations and iPaaS solutions',
            'Experience with ADP, Oracle HCM, and BambooHR',
            'Apache NiFi and data pipeline development',
            'Groovy scripting and real-time data synchronization',
        ]
    }
];

function Carousel() {
    const [activeSkill, setActiveSkill] = useState(null);
    const groupRef = useRef();
    const targetRotation = useRef(0);
    const isDragging = useRef(false);
    const previousMouseX = useRef(0);
    const dragStartRotation = useRef(0);
    const dragVelocity = useRef(0);
    const lastDragDirection = useRef(1);
    const [carouselRadius, setCarouselRadius] = useState(5);
    const touchStartTime = useRef(0);
    const touchStartPos = useRef(null);
    const reducedMotion = useRef(false);

    React.useEffect(() => {
        const query = window.matchMedia('(prefers-reduced-motion: reduce)');
        reducedMotion.current = query.matches;
        const onChange = e => {
            reducedMotion.current = e.matches;
        };
        query.addEventListener('change', onChange);
        return () => query.removeEventListener('change', onChange);
    }, []);

    // Update radius based on screen width
    React.useEffect(() => {
        const updateRadius = () => {
            const width = window.innerWidth;
            // Scale radius between 3.5 and 6 based on screen width
            const newRadius = Math.max(3.5, Math.min(6, width / 300));
            setCarouselRadius(newRadius);
        };

        // Initial update
        updateRadius();

        // Update on resize
        window.addEventListener('resize', updateRadius);
        return () => window.removeEventListener('resize', updateRadius);
    }, []);

    useFrame(() => {
        if (!activeSkill && !isDragging.current) {
            if (Math.abs(dragVelocity.current) > 0.0001) {
                dragVelocity.current *= 0.98;
                groupRef.current.rotation.y += dragVelocity.current;
            } else if (!reducedMotion.current) {
                dragVelocity.current = 0;
                groupRef.current.rotation.y += 0.001 * lastDragDirection.current;
                
                if (groupRef.current.rotation.y > Math.PI) {
                    groupRef.current.rotation.y -= Math.PI * 2;
                } else if (groupRef.current.rotation.y < -Math.PI) {
                    groupRef.current.rotation.y += Math.PI * 2;
                }
            }
        } else if (activeSkill) {
            const diff = targetRotation.current - groupRef.current.rotation.y;
            const normalizedDiff = ((diff + Math.PI) % (Math.PI * 2)) - Math.PI;
            groupRef.current.rotation.y += normalizedDiff * 0.05;
        }
    });

    const handlePointerDown = (e) => {
        isDragging.current = true;
        previousMouseX.current = e.touches ? e.touches[0].clientX : e.clientX;
        dragStartRotation.current = groupRef.current.rotation.y;
        dragVelocity.current = 0;
    };

    const handlePointerMove = (e) => {
        if (isDragging.current && !activeSkill) {
            const clientX = e.touches ? e.touches[0].clientX : e.clientX;
            const deltaX = clientX - previousMouseX.current;
            const rotationSpeed = 0.002;
            
            const rotation = deltaX * rotationSpeed;
            groupRef.current.rotation.y += rotation;
            
            lastDragDirection.current = Math.sign(deltaX) || 1;
            
            dragVelocity.current = rotation;
            previousMouseX.current = clientX;
        }
    };

    const handlePointerUp = () => {
        // Keep the velocity accumulated from the last pointer move as the
        // fling momentum (mirrors the touch handler). The previous calc here
        // mixed a clientX coordinate with a timestamp and always produced ~0.
        isDragging.current = false;
    };

    const handleTouchStart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        isDragging.current = false; // Start as not dragging
        touchStartTime.current = Date.now();
        touchStartPos.current = e.touches[0].clientX;
        previousMouseX.current = e.touches[0].clientX;
        dragStartRotation.current = groupRef.current.rotation.y;
        dragVelocity.current = 0;
    };

    const handleTouchMove = (e) => {
        if (!touchStartPos.current) return;
        
        e.preventDefault();
        e.stopPropagation();

        const moveX = Math.abs(e.touches[0].clientX - touchStartPos.current);
        
        // Only start dragging if we've moved significantly
        if (moveX > 5) {
            isDragging.current = true;
        }

        if (isDragging.current) {
            const touch = e.touches[0];
            const deltaX = touch.clientX - previousMouseX.current;
            const rotationSpeed = 0.005;
            
            groupRef.current.rotation.y += deltaX * rotationSpeed;
            lastDragDirection.current = Math.sign(deltaX) || 1;
            dragVelocity.current = deltaX * rotationSpeed;
            previousMouseX.current = touch.clientX;
        }
    };

    const handleTouchEnd = (e) => {
        if (!isDragging.current) return;
        
        e.preventDefault();
        e.stopPropagation();
        
        isDragging.current = false;
        
        const touch = e.changedTouches[0];
        const deltaX = touch.clientX - previousMouseX.current;
        dragVelocity.current = deltaX * 0.002; // Adjusted momentum
    };

    const handleClick = (skill, index) => {
        // Only check drag distance if we were actually dragging
        if (isDragging.current) {
            const dragDistance = Math.abs(groupRef.current.rotation.y - dragStartRotation.current);
            if (dragDistance > 0.01) return; // Ignore if we've dragged too far
        }

        if (activeSkill === skill) {
            setActiveSkill(null);
            groupRef.current.rotation.y = groupRef.current.rotation.y % (Math.PI * 2);
            targetRotation.current = groupRef.current.rotation.y;
        } else {
            setActiveSkill(skill);

            const currentRotation = groupRef.current.rotation.y % (Math.PI * 2);
            const normalizedCurrent = currentRotation < 0 ? currentRotation + Math.PI * 2 : currentRotation;
            
            const targetAngle = -(index / skills.length) * Math.PI * 2;
            const normalizedTarget = targetAngle % (Math.PI * 2);
            
            let diff = normalizedTarget - normalizedCurrent;
            if (Math.abs(diff) > Math.PI) {
                diff = diff > 0 ? diff - Math.PI * 2 : diff + Math.PI * 2;
            }
            
            targetRotation.current = normalizedCurrent + diff;
        }
    };

    return (
        <group ref={groupRef}>
            <mesh
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerLeave={handlePointerUp}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                visible={false}
            >
                <cylinderGeometry args={[carouselRadius + 2, carouselRadius + 2, 0.1, 32]} />
                <meshBasicMaterial transparent opacity={0} />
            </mesh>

            {/* Carousel content */}
            {skills.map((skill, index) => {
                const angle = (index / skills.length) * Math.PI * 2;
                return (
                    <SkillCard
                        key={skill.name}
                        position={[
                            Math.sin(angle) * carouselRadius,
                            0,
                            Math.cos(angle) * carouselRadius
                        ]}
                        rotation={[0, angle, 0]}
                        skill={skill}
                        isActive={activeSkill === skill}
                        onClick={() => handleClick(skill, index)}
                    />
                );
            })}
            {activeSkill && (
                <Html position={[0, 1.5, 0]} center>
                    <div style={{
                        background: 'rgba(0, 0, 0, 0.8)',
                        padding: '20px',
                        borderRadius: '8px',
                        color: 'white',
                        width: '300px',
                        textAlign: 'left',
                        fontSize: '14px',
                        lineHeight: '1.5'
                    }}>
                        <h3 style={{ 
                            margin: '0 0 15px 0',
                            textAlign: 'center',
                            fontSize: '18px',
                            color: '#fff'
                        }}>{activeSkill.name}</h3>
                        <ul style={{ margin: 0, paddingLeft: '20px', lineHeight: 1.6 }}>
                            {activeSkill.points.map(point => (
                                <li key={point} style={{ marginBottom: '8px' }}>
                                    {point}
                                </li>
                            ))}
                        </ul>
                        <div style={{ textAlign: 'center', marginTop: '15px' }}>
                            <button 
                                onClick={() => {
                                    setActiveSkill(null);
                                }}
                                style={{
                                    background: 'white',
                                    border: 'none',
                                    padding: '5px 15px',
                                    borderRadius: '4px',
                                    cursor: 'pointer'
                                }}
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </Html>
            )}
        </group>
    );
}

const SkillList = styled('details')`
    max-width: 800px;
    margin: 0 auto;
    padding: 0 20px 20px;
    color: ${props => props.theme.color.textLight};

    summary {
        cursor: pointer;
        text-align: center;
        opacity: 0.8;
    }

    h2 {
        color: ${props => props.theme.color.accent};
        font-size: 1.2rem;
        margin: 1rem 0 0.5rem;
    }
`;

export function Head({ location }) {
    return <Seo title="Skills" pathname={location.pathname} />;
}

const SkillsPage = () => (
    <Layout>
        <div style={{
            width: '100%',
            maxWidth: '800px',
            margin: '0 auto',
            padding: '20px 20px 0',
            textAlign: 'center',
            color: '#fff'
        }}>
            <PageTitle>Technical Skills</PageTitle>
            <p style={{
                fontSize: '1rem',
                lineHeight: '1.6',
                marginBottom: '0.5rem',
                opacity: '0.9'
            }}>
                Explore my technical skills by interacting with the carousel below. Click and drag to rotate the wheel, or tap on any skill card to view detailed information about my experience. The carousel auto-rotates when idle, making it easy to browse through all skills.
            </p>
        </div>
        <div style={{ 
            width: '100%',
            height: '45vh',
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
            overflow: 'hidden',
            background: 'transparent'
        }}>
            <Canvas 
                camera={{ 
                    position: [0, 1, 9.25],
                    fov: 42.5,
                }}
                style={{
                    width: '100%',
                    height: '100%',
                    touchAction: 'none',
                }}
                aria-hidden="true"
                gl={{ alpha: true }}
            >
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <Carousel />
            </Canvas>
        </div>
        <SkillList>
            <summary>View skills as a list</summary>
            {skills.map(skill => (
                <section key={skill.name}>
                    <h2>{skill.name}</h2>
                    <ul>
                        {skill.points.map(point => (
                            <li key={point}>{point}</li>
                        ))}
                    </ul>
                </section>
            ))}
        </SkillList>
    </Layout>
);

export default SkillsPage;
