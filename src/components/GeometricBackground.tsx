import { useEffect, useState } from "react";

interface Shape {
  id: number;
  type: "triangle" | "circle" | "square";
  size: number;
  x: number;
  y: number;
  rotation: number;
}

const GeometricBackground = () => {
  const [shapes, setShapes] = useState<Shape[]>([]);

  useEffect(() => {
    const generateShapes = () => {
      const newShapes: Shape[] = [];
      const shapeCount = 15;

      for (let i = 0; i < shapeCount; i++) {
        newShapes.push({
          id: i,
          type: ["triangle", "circle", "square"][Math.floor(Math.random() * 3)] as "triangle" | "circle" | "square",
          size: Math.random() * 60 + 20,
          x: Math.random() * 100,
          y: Math.random() * 100,
          rotation: Math.random() * 360,
        });
      }

      setShapes(newShapes);
    };

    generateShapes();
  }, []);

  const getShapeClasses = (shape: Shape) => {
    const baseClasses = "shape absolute opacity-10 pointer-events-none";
    const sizeStyle = { width: `${shape.size}px`, height: `${shape.size}px` };
    const positionStyle = {
      left: `${shape.x}%`,
      top: `${shape.y}%`,
      transform: `rotate(${shape.rotation}deg)`,
    };

    switch (shape.type) {
      case "triangle":
        return {
          className: `${baseClasses} shape-triangle`,
          style: {
            ...positionStyle,
            borderBottomWidth: `${shape.size}px`,
            borderLeftWidth: `${shape.size / 2}px`,
            borderRightWidth: `${shape.size / 2}px`,
          },
        };
      case "circle":
        return {
          className: `${baseClasses} shape-circle`,
          style: { ...sizeStyle, ...positionStyle },
        };
      case "square":
        return {
          className: `${baseClasses} shape-square`,
          style: { ...sizeStyle, ...positionStyle },
        };
      default:
        return { className: baseClasses, style: positionStyle };
    }
  };

  return (
    <div className="geometric-shapes">
      {shapes.map((shape) => {
        const shapeProps = getShapeClasses(shape);
        return <div key={shape.id} className={shapeProps.className} style={shapeProps.style} />;
      })}
    </div>
  );
};

export default GeometricBackground;