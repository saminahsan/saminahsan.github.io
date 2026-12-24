'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Button, ButtonGroup } from '@heroui/react';
import { useTheme } from 'next-themes';
import {
  ArrowRotateLeft,
  MagnifierMinus,
  MagnifierPlus,
} from '@gravity-ui/icons';
import createGlobe from 'cobe';

const MIN_SCALE = 0.7;
const MAX_SCALE = 2.4;
const INITIAL_SCALE = 0.95;
const THETA_LIMIT = 1.15;
const FOCUS_LONGITUDE = 84;
const INITIAL_PHI = 1.5 * Math.PI - (FOCUS_LONGITUDE * Math.PI) / 180;
const INITIAL_THETA = 0.28;

const GLOBE_THEMES = {
  dark: {
    dark: 1,
    diffuse: 1.2,
    mapBrightness: 4.5,
    baseColor: [0.3, 0.33, 0.48],
    markerColor: [0.74, 0.58, 1],
    glowColor: [0.18, 0.15, 0.36],
  },
  light: {
    dark: 0,
    diffuse: 1.2,
    mapBrightness: 5,
    baseColor: [0.78, 0.79, 0.86],
    markerColor: [0.5, 0.36, 0.86],
    glowColor: [0.92, 0.92, 0.98],
  },
};

const INITIAL_VIEW = {
  phi: INITIAL_PHI,
  theta: INITIAL_THETA,
  scale: INITIAL_SCALE,
  targetPhi: INITIAL_PHI,
  targetTheta: INITIAL_THETA,
  targetScale: INITIAL_SCALE,
  velocityPhi: 0,
  velocityTheta: 0,
};

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function TravelMap({ visited = [] }) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme !== 'light';

  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const globeRef = useRef(null);
  const labelRefs = useRef(new Map());
  const [labelSides, setLabelSides] = useState({});

  const visitedRef = useRef(visited);
  visitedRef.current = visited;

  const viewRef = useRef({ ...INITIAL_VIEW });
  const currentRef = useRef({
    phi: INITIAL_PHI,
    theta: INITIAL_THETA,
    scale: INITIAL_SCALE,
  });
  const dragRef = useRef({
    active: false,
    pointers: new Map(),
    lastX: 0,
    lastY: 0,
    pinchDistance: 0,
    pinchScale: INITIAL_SCALE,
  });
  const reducedMotionRef = useRef(false);

  const themeRef = useRef(GLOBE_THEMES[isDark ? 'dark' : 'light']);
  themeRef.current = GLOBE_THEMES[isDark ? 'dark' : 'light'];

  const markerKey = visited
    .map((place) => `${place.id}:${place.lat}:${place.lng}`)
    .join('|');

  const zoomBy = useCallback((factor) => {
    const view = viewRef.current;
    view.velocityPhi = 0;
    view.velocityTheta = 0;
    view.targetScale = clamp(
      view.targetScale * factor,
      MIN_SCALE,
      MAX_SCALE
    );
  }, []);

  const resetView = useCallback(() => {
    const view = viewRef.current;
    view.targetPhi = INITIAL_PHI;
    view.targetTheta = INITIAL_THETA;
    view.targetScale = INITIAL_SCALE;
    view.velocityPhi = 0;
    view.velocityTheta = 0;
  }, []);

  // Stagger label sides above/below markers when their default positions collide.
  const updateLabelSides = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const anchors = new Map();
    stage.querySelectorAll('div').forEach((element) => {
      const name =
        element.style.anchorName || element.style.getPropertyValue('anchor-name');
      if (name?.startsWith('--cobe-')) {
        anchors.set(name.slice('--cobe-'.length), element);
      }
    });

    const items = [];
    for (const place of visitedRef.current) {
      const label = labelRefs.current.get(place.id);
      const anchor = anchors.get(place.id);
      if (!label || !anchor) continue;

      const width = label.offsetWidth;
      const height = label.offsetHeight;
      if (!width || !height) continue;

      const anchorRect = anchor.getBoundingClientRect();
      const centerX = anchorRect.left + anchorRect.width / 2;
      const left = centerX - width / 2;
      const right = centerX + width / 2;

      items.push({
        id: place.id,
        anchorY: anchorRect.top,
        above: {
          left,
          right,
          top: anchorRect.top - 8 - height,
          bottom: anchorRect.top - 8,
        },
        below: {
          left,
          right,
          top: anchorRect.bottom + 8,
          bottom: anchorRect.bottom + 8 + height,
        },
      });
    }

    if (items.length === 0) return;

    items.sort((a, b) => a.anchorY - b.anchorY);

    const placed = [];
    const nextSides = {};
    const overlapArea = (rect) =>
      placed.reduce((sum, other) => {
        const width = Math.min(rect.right, other.right) - Math.max(rect.left, other.left);
        const height = Math.min(rect.bottom, other.bottom) - Math.max(rect.top, other.top);
        return width > 0 && height > 0 ? sum + width * height : sum;
      }, 0);

    for (const item of items) {
      const side = overlapArea(item.below) < overlapArea(item.above) ? 'below' : 'above';
      nextSides[item.id] = side;
      placed.push(side === 'below' ? item.below : item.above);
    }

    setLabelSides((previous) => {
      const keys = Object.keys(nextSides);
      const unchanged =
        keys.length === Object.keys(previous).length &&
        keys.every((key) => previous[key] === nextSides[key]);
      return unchanged ? previous : nextSides;
    });
  }, []);

  // Create the cobe globe and tear it down on unmount.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const rect = stageRef.current?.getBoundingClientRect();
    const width = Math.max(1, Math.round(rect?.width || 400));
    const height = Math.max(1, Math.round(rect?.height || 400));

    const globe = createGlobe(canvas, {
      devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
      width,
      height,
      phi: currentRef.current.phi,
      theta: currentRef.current.theta,
      scale: currentRef.current.scale,
      mapSamples: 16000,
      markerElevation: 0.04,
      markers: visitedRef.current.map((place) => ({
        id: place.id,
        location: [place.lat, place.lng],
        size: 0.025,
      })),
      ...themeRef.current,
    });
    globeRef.current = globe;
    updateLabelSides();

    return () => {
      globe.destroy();
      globeRef.current = null;
    };
    // markerKey rebuilds the globe if the configured places change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [markerKey]);

  // Keep globe colors in sync when the theme changes.
  useEffect(() => {
    globeRef.current?.update(themeRef.current);
  }, [isDark]);

  // Track the stage size so the canvas stays crisp.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    const updateSize = () => {
      const rect = stage.getBoundingClientRect();
      const width = Math.max(1, Math.round(rect.width));
      const height = Math.max(1, Math.round(rect.height));
      globeRef.current?.update({ width, height });
      updateLabelSides();
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [updateLabelSides]);

  // Respect reduced motion preferences.
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = query.matches;
    const handleChange = (event) => {
      reducedMotionRef.current = event.matches;
    };
    query.addEventListener?.('change', handleChange);
    return () => query.removeEventListener?.('change', handleChange);
  }, []);

  // Wheel zoom needs a non-passive listener to prevent page scroll.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    const handleWheel = (event) => {
      if (event.ctrlKey) return;
      event.preventDefault();
      const view = viewRef.current;
      view.velocityPhi = 0;
      view.velocityTheta = 0;
      view.targetScale = clamp(
        view.targetScale * Math.exp(-event.deltaY * 0.0012),
        MIN_SCALE,
        MAX_SCALE
      );
    };

    stage.addEventListener('wheel', handleWheel, { passive: false });
    return () => stage.removeEventListener('wheel', handleWheel);
  }, []);

  // Animation loop: smooths rotation/zoom and drives cobe.
  useEffect(() => {
    let frameId = 0;

    const tick = () => {
      const view = viewRef.current;
      const current = currentRef.current;
      const reduced = reducedMotionRef.current;
      const ease = reduced ? 1 : 0.22;

      if (!dragRef.current.active && !reduced) {
        if (view.velocityPhi !== 0 || view.velocityTheta !== 0) {
          view.targetPhi += view.velocityPhi;
          view.targetTheta = clamp(
            view.targetTheta + view.velocityTheta,
            -THETA_LIMIT,
            THETA_LIMIT
          );
          view.velocityPhi *= 0.92;
          view.velocityTheta *= 0.92;
          if (Math.abs(view.velocityPhi) < 0.0005) view.velocityPhi = 0;
          if (Math.abs(view.velocityTheta) < 0.0005) view.velocityTheta = 0;
        }
      }

      current.phi += (view.targetPhi - current.phi) * ease;
      current.theta += (view.targetTheta - current.theta) * ease;
      current.scale += (view.targetScale - current.scale) * ease;

      globeRef.current?.update({
        phi: current.phi,
        theta: current.theta,
        scale: current.scale,
      });

      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, []);

  const handlePointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    const canvas = event.currentTarget;
    canvas.setPointerCapture?.(event.pointerId);

    const drag = dragRef.current;
    drag.pointers.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY,
    });

    if (drag.pointers.size === 1) {
      drag.active = true;
      drag.lastX = event.clientX;
      drag.lastY = event.clientY;
      const view = viewRef.current;
      view.velocityPhi = 0;
      view.velocityTheta = 0;
    } else if (drag.pointers.size === 2) {
      drag.active = false;
      const [first, second] = [...drag.pointers.values()];
      drag.pinchDistance =
        Math.hypot(first.x - second.x, first.y - second.y) || 1;
      drag.pinchScale = viewRef.current.targetScale;
    }
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag.pointers.has(event.pointerId)) return;

    drag.pointers.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY,
    });

    const view = viewRef.current;

    if (drag.pointers.size === 2) {
      const [first, second] = [...drag.pointers.values()];
      const distance =
        Math.hypot(first.x - second.x, first.y - second.y) || 1;
      view.targetScale = clamp(
        drag.pinchScale * (distance / drag.pinchDistance),
        MIN_SCALE,
        MAX_SCALE
      );
      return;
    }

    if (!drag.active) return;

    const dx = event.clientX - drag.lastX;
    const dy = event.clientY - drag.lastY;
    drag.lastX = event.clientX;
    drag.lastY = event.clientY;

    const sensitivity = 0.0075 / Math.max(0.8, view.scale);
    view.targetPhi += dx * sensitivity;
    view.targetTheta = clamp(
      view.targetTheta + dy * sensitivity,
      -THETA_LIMIT,
      THETA_LIMIT
    );
    view.velocityPhi = dx * sensitivity * 0.6;
    view.velocityTheta = dy * sensitivity * 0.6;
  };

  const handlePointerEnd = (event) => {
    const drag = dragRef.current;
    if (!drag.pointers.has(event.pointerId)) return;

    drag.pointers.delete(event.pointerId);
    try {
      event.currentTarget.releasePointerCapture?.(event.pointerId);
    } catch {
      // The pointer may already have been released by the browser.
    }

    if (drag.pointers.size === 1) {
      const [remaining] = [...drag.pointers.values()];
      drag.active = true;
      drag.lastX = remaining.x;
      drag.lastY = remaining.y;
      viewRef.current.velocityPhi = 0;
      viewRef.current.velocityTheta = 0;
    } else if (drag.pointers.size === 0) {
      drag.active = false;
    }
  };

  const handleKeyDown = (event) => {
    const view = viewRef.current;

    switch (event.key) {
      case 'ArrowLeft':
        view.targetPhi -= 0.16;
        break;
      case 'ArrowRight':
        view.targetPhi += 0.16;
        break;
      case 'ArrowUp':
        view.targetTheta = clamp(
          view.targetTheta - 0.12,
          -THETA_LIMIT,
          THETA_LIMIT
        );
        break;
      case 'ArrowDown':
        view.targetTheta = clamp(
          view.targetTheta + 0.12,
          -THETA_LIMIT,
          THETA_LIMIT
        );
        break;
      case '+':
      case '=':
        zoomBy(1.2);
        break;
      case '-':
      case '_':
        zoomBy(1 / 1.2);
        break;
      case '0':
      case 'Home':
        resetView();
        break;
      default:
        return;
    }

    event.preventDefault();
  };

  const countries = visited.map((place) => place.country).join(', ');

  return (
    <div>
      <div className="mx-auto w-full max-w-[420px]">
        <div
          ref={stageRef}
          className="relative aspect-square w-full touch-none select-none overflow-hidden rounded-2xl border border-separator/70 bg-background/40"
        >
          <canvas
            ref={canvasRef}
            role="img"
            tabIndex={0}
            aria-label={`Interactive globe showing visited countries: ${countries}. Drag to rotate, scroll or pinch to zoom, and use the arrow keys, plus, minus, or 0 to control the globe.`}
            className="block size-full cursor-grab outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus active:cursor-grabbing"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            onKeyDown={handleKeyDown}
          />

          {visited.map((place) => {
            const isBelow = labelSides[place.id] === 'below';

            return (
              <span
                key={place.id}
                ref={(node) => {
                  if (node) {
                    labelRefs.current.set(place.id, node);
                  } else {
                    labelRefs.current.delete(place.id);
                  }
                }}
                aria-hidden="true"
                className={`pointer-events-none absolute z-10 -translate-x-1/2 whitespace-nowrap bg-accent px-1 py-[0.15rem] font-mono text-[0.55rem] uppercase leading-[1.6] tracking-[0.08em] text-accent-foreground transition-[opacity,filter] duration-[800ms] after:absolute after:left-1/2 after:-translate-x-1/2 after:border-[5px] after:border-transparent after:content-[''] sm:px-[0.35rem] sm:text-[0.6rem] max-[359px]:hidden ${
                  isBelow
                    ? 'mt-2 after:bottom-full after:translate-y-px after:border-b-accent'
                    : 'mb-2 after:top-full after:-translate-y-px after:border-t-accent'
                }`}
                style={{
                  positionAnchor: `--cobe-${place.id}`,
                  left: 'anchor(center)',
                  ...(isBelow
                    ? { top: 'anchor(bottom)' }
                    : { bottom: 'anchor(top)' }),
                  opacity: `var(--cobe-visible-${place.id}, 0)`,
                  filter: `blur(var(--cobe-visible-${place.id}, 10px))`,
                }}
              >
                {place.country}
              </span>
            );
          })}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 px-1">
          <p className="text-[11px] leading-relaxed text-muted sm:text-xs">
            Drag to rotate · Scroll or pinch to zoom
          </p>

          <ButtonGroup variant="outline" size="sm">
            <Button
              isIconOnly
              aria-label="Zoom out"
              onPress={() => zoomBy(1 / 1.25)}
            >
              <MagnifierMinus className="size-4" aria-hidden="true" />
            </Button>
            <Button
              isIconOnly
              aria-label="Zoom in"
              onPress={() => zoomBy(1.25)}
            >
              <MagnifierPlus className="size-4" aria-hidden="true" />
            </Button>
            <Button
              isIconOnly
              aria-label="Reset globe view"
              onPress={resetView}
            >
              <ArrowRotateLeft className="size-4" aria-hidden="true" />
            </Button>
          </ButtonGroup>
        </div>
      </div>
    </div>
  );
}

export default TravelMap;
