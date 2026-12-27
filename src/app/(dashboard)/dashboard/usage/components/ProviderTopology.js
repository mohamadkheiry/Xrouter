"use client";

import { useMemo, useState, useEffect, useCallback, useRef } from "react";
import PropTypes from "prop-types";
import {
  ReactFlow,
  Handle,
  Position,
  Controls,
  BaseEdge,
  getBezierPath,
  useStore,
  useUpdateNodeInternals,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { AI_PROVIDERS } from "@/shared/constants/providers";
import { getProviderIconSrc, markProviderIconMissing } from "@/shared/utils/providerIcon";
import { getTopologyLayout, PROVIDER_SIZE, ROUTER_SIZE } from "./providerTopologyLayout";
import { topologyProviders } from "@/shared/utils/providerActivity";

// Energy orbs + electric sparks along active edges
const KAME_PARTICLE_COUNT = 3;
const SPARK_COUNT = 2;

function getProviderConfig(providerId) {
  return AI_PROVIDERS[providerId] || { color: "#6b7280", name: providerId };
}

function getProviderImageUrl(providerId) {
  return getProviderIconSrc(providerId);
}

// Custom provider node - rectangle with image + name
function ProviderNode({ data }) {
  const { label, color, imageUrl, textIcon, active, count, error } = data;
  const [imgError, setImgError] = useState(false);
  return (
    <div
      data-state={active ? "active" : error ? "error" : "idle"}
      data-count={count}
      title={label}
      className="flex items-center gap-2 px-3 rounded-[14px] border bg-surface transition-[border-color,box-shadow] duration-200"
      style={{
        ...PROVIDER_SIZE,
        borderColor: error ? "#ef4444" : active ? color : "var(--color-border)",
        boxShadow: active ? `0 0 0 3px ${color}18, 0 0 22px ${color}38` : "none",
      }}
    >
      <Handle type="target" position={Position.Top} id="top" className="!bg-transparent !border-0 !w-0 !h-0" />
      <Handle type="target" position={Position.Bottom} id="bottom" className="!bg-transparent !border-0 !w-0 !h-0" />
      <Handle type="target" position={Position.Left} id="left" className="!bg-transparent !border-0 !w-0 !h-0" />
      <Handle type="target" position={Position.Right} id="right" className="!bg-transparent !border-0 !w-0 !h-0" />

      {/* Provider icon */}
      <div
        className="w-8 h-8 rounded-md flex items-center justify-center shrink-0"
        style={{ backgroundColor: `${color}15` }}
      >
        {imageUrl && !imgError ? (
          <img
            src={imageUrl}
            alt={label}
            className="w-6 h-6 rounded-sm object-contain"
            loading="eager"
            decoding="async"
            onError={() => {
              const m = imageUrl?.match(/^\/providers\/([^/]+)\.png$/i);
              if (m) markProviderIconMissing(m[1]);
              setImgError(true);
            }}
          />
        ) : (
          <span className="text-sm font-bold" style={{ color }}>{textIcon}</span>
        )}
      </div>

      {/* Provider name */}
      <bdi data-i18n-skip="true" className="min-w-0 flex-1 truncate text-sm font-medium text-text-main">
        {label}
      </bdi>
      <span className="sr-only">{active ? "Active" : error ? "Error" : "Idle"}</span>
      {error && <span className="font-bold text-red-500" aria-hidden="true">!</span>}
      {active && (
        <span className="min-w-5 rounded-full bg-primary px-1 text-center text-xs font-bold leading-5 text-white tabular-nums">
          {count}
        </span>
      )}
    </div>
  );
}

ProviderNode.propTypes = {
  data: PropTypes.object.isRequired,
};

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener?.("change", update);
    return () => query.removeEventListener?.("change", update);
  }, []);

  return reduced;
}

// Center Xrouter node — pulse/glow on card only (no expanding rings)
function RouterNode({ data }) {
  const powering = (data.activeCount || 0) > 0;
  return (
    <div
      style={ROUTER_SIZE}
      className={`relative z-[1] flex items-center justify-center gap-2 rounded-[16px] border ${
        powering
          ? "topology-router-core border-primary bg-gradient-to-br from-primary/25 via-amber-400/20 to-cyan-400/25"
          : "border-border bg-surface"
      }`}
    >
      {powering && <span aria-hidden className="topology-router-aura" />}
      <Handle type="source" position={Position.Top} id="top" className="!bg-transparent !border-0 !w-0 !h-0" />
      <Handle type="source" position={Position.Bottom} id="bottom" className="!bg-transparent !border-0 !w-0 !h-0" />
      <Handle type="source" position={Position.Left} id="left" className="!bg-transparent !border-0 !w-0 !h-0" />
      <Handle type="source" position={Position.Right} id="right" className="!bg-transparent !border-0 !w-0 !h-0" />

      <img
        src="/favicon.svg"
        alt="Xrouter"
        className={`w-6 h-6 ${powering ? "topology-router-icon" : ""}`}
        loading="eager"
        decoding="async"
      />
      <span className={`text-sm font-bold ${powering ? "topology-router-label text-primary" : "text-text-main"}`}>
        Xrouter
      </span>
      {data.activeCount > 0 && (
        <span className="topology-router-badge px-1.5 py-0.5 rounded-full bg-brand-600 text-white text-xs font-bold tabular-nums">
          {data.activeCount}
        </span>
      )}
    </div>
  );
}

RouterNode.propTypes = {
  data: PropTypes.object.isRequired,
};

// Active: soft glass glow + flowing light. Idle/error: solid BaseEdge.
function TopologyEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  data,
}) {
  const [edgePath] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });
  const active = !!data?.active;
  const reduceMotion = !!data?.reduceMotion;
  const stroke = style.stroke || "var(--color-border)";
  const gradientId = `topology-gradient-${id}`;

  if (!active) {
    return <BaseEdge id={id} path={edgePath} style={{ ...style, stroke }} />;
  }

  return (
    <g className="topology-edge-electric">
      <defs>
        <linearGradient
          id={gradientId}
          gradientUnits="userSpaceOnUse"
          x1={sourceX}
          y1={sourceY}
          x2={targetX}
          y2={targetY}
        >
          <stop offset="0%" stopColor="var(--color-primary)" />
          <stop offset="55%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      {/* Outer glow */}
      <path
        d={edgePath}
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth={10}
        strokeOpacity={0.32}
        strokeLinecap="round"
        className={reduceMotion ? undefined : "topology-edge-halo"}
      />
      {/* Mid plasma */}
      <path
        d={edgePath}
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth={5}
        strokeOpacity={0.9}
        strokeLinecap="round"
        className={reduceMotion ? undefined : "topology-edge-plasma"}
      />
      {/* Hot white core */}
      <BaseEdge
        id={id}
        path={edgePath}
        style={{ stroke: "#f8fafc", strokeWidth: 2.4, opacity: 1 }}
        className={reduceMotion ? undefined : "topology-edge-kame"}
      />
      {!reduceMotion && (
        <>
          {/* Energy orbs */}
          {Array.from({ length: KAME_PARTICLE_COUNT }, (_, i) => (
            <circle
              key={`${id}-p-${i}`}
              r={i % 2 === 0 ? 4 : 2.5}
              fill={i % 3 === 0 ? "#fde047" : i % 3 === 1 ? "#67e8f9" : "#fff"}
              opacity={0.95}
            >
              <animateMotion dur={`${0.4 + i * 0.08}s`} repeatCount="indefinite" path={edgePath} begin={`${i * 0.09}s`} />
            </circle>
          ))}
          {/* Electric sparks */}
          {Array.from({ length: SPARK_COUNT }, (_, i) => (
            <circle key={`${id}-s-${i}`} r={1.8} fill="#e0f2fe" opacity={0}>
              <animate
                attributeName="opacity"
                values="0;1;0;0;1;0"
                dur={`${0.35 + (i % 3) * 0.1}s`}
                begin={`${i * 0.07}s`}
                repeatCount="indefinite"
              />
              <animateMotion dur={`${0.28 + i * 0.05}s`} repeatCount="indefinite" path={edgePath} begin={`${i * 0.11}s`} />
            </circle>
          ))}
        </>
      )}
    </g>
  );
}

TopologyEdge.propTypes = {
  id: PropTypes.string,
  sourceX: PropTypes.number,
  sourceY: PropTypes.number,
  targetX: PropTypes.number,
  targetY: PropTypes.number,
  sourcePosition: PropTypes.string,
  targetPosition: PropTypes.string,
  style: PropTypes.object,
  data: PropTypes.object,
};

const nodeTypes = { provider: ProviderNode, router: RouterNode };
const edgeTypes = { topology: TopologyEdge };

// Grace period before forcing a DOM re-measure of nodes xyflow lost track of.
const REMEASURE_DELAY_MS = 250;
// Reserve a strip for the horizontal zoom controls even on a narrow phone.
const fitOpts = { padding: { top: "16px", bottom: "58px", left: "16px", right: "16px" }, duration: 0 };

// Ids of rendered nodes that xyflow has no handle bounds for (= not measured).
const unmeasuredNodeIds = (s) => {
  const ids = [];
  s.nodeLookup.forEach((n) => {
    if (!n.hidden && !n.internals.handleBounds) ids.push(n.id);
  });
  return ids.join(",");
};

// Safety net, rendered inside <ReactFlow>. xyflow re-measures a node only when
// its ResizeObserver reports a size change. When it drops a node's measurement
// right after that observer already reported the current size, nothing ever
// fires again: the node stays `visibility: hidden` and its edges are never
// drawn, while the DOM element itself has a perfectly good size. Seen as
// "canvas blank, only the Xrouter chip comes back on a request" (the router's
// badge changes its size; provider chips never change size). If nodes are
// still unmeasured after a short grace period, measure them straight from the
// DOM instead of waiting for a resize that will not come.
function MeasurementGuard() {
  const missing = useStore(unmeasuredNodeIds);
  const updateNodeInternals = useUpdateNodeInternals();
  useEffect(() => {
    if (!missing) return undefined;
    const id = setTimeout(() => updateNodeInternals(missing.split(",")), REMEASURE_DELAY_MS);
    return () => clearTimeout(id);
  }, [missing, updateNodeInternals]);
  return null;
}

function buildLayout(providers, activity, reduceMotion = false) {
  const layout = getTopologyLayout(providers.length);
  const nodes = [];
  const edges = [];

  nodes.push({
    id: "router",
    type: "router",
    position: layout.router,
    data: { activeCount: activity?.counts.size || 0 },
    draggable: false,
  });

  const edgeStyle = (active, error) => {
    if (error) return { stroke: "#ef4444", strokeWidth: 2.5, opacity: 0.9 };
    if (active) return { stroke: "#22d3ee", strokeWidth: 3.5, opacity: 1 };
    return { stroke: "var(--color-text-muted)", strokeWidth: 1.5, opacity: 0.3 };
  };

  providers.forEach((p, i) => {
    const config = getProviderConfig(p.provider);
    const count = activity?.counts.get(p.provider) || 0;
    const active = count > 0;
    const error = !!activity?.errors.has(p.provider);
    const pulse = !!activity?.pulse.has(p.provider);
    const nodeId = `provider-${encodeURIComponent(p.provider)}`;
    const data = {
      label: (config.name !== p.provider ? config.name : null) || p.nodeName || p.name || p.provider,
      color: config.color || "#6b7280",
      imageUrl: AI_PROVIDERS[p.provider] ? getProviderImageUrl(p.provider) : null,
      textIcon: config.textIcon || (p.nodeName || p.provider || "?").slice(0, 2).toUpperCase(),
      active,
      count,
      error,
    };

    const { position, sourceHandle, targetHandle } = layout.providers[i];

    nodes.push({
      id: nodeId,
      type: "provider",
      position,
      data,
      draggable: false,
    });

    edges.push({
      id: `e-${nodeId}`,
      type: "topology",
      source: "router",
      sourceHandle,
      target: nodeId,
      targetHandle,
      animated: false,
      data: { active, reduceMotion },
      style: edgeStyle(active || pulse, error),
    });
  });

  return { nodes, edges };
}

export default function ProviderTopology({ providers = [], activity }) {
  const reduceMotion = usePrefersReducedMotion();
  const displayed = useMemo(() => topologyProviders(providers, activity), [providers, activity]);
  const { nodes: layoutNodes, edges } = useMemo(() => {
    return buildLayout(displayed, activity, reduceMotion);
  }, [displayed, activity, reduceMotion]);

  // Carry xyflow's own measurements across layout rebuilds. buildLayout returns
  // fresh node objects on every activity change; without `measured` on them,
  // xyflow discards each node's size and handle bounds, hides the node and
  // drops its edges until a ResizeObserver re-measure that can be missed
  // (see MeasurementGuard). Persisting the reported dimensions keeps nodes
  // measured, edges drawn and fitView aware of every node.
  const [measuredById, setMeasuredById] = useState({});
  const onNodesChange = useCallback((changes) => {
    const updates = {};
    let any = false;
    for (const c of changes) {
      if (c.type === "dimensions" && c.dimensions?.width > 0 && c.dimensions?.height > 0) {
        updates[c.id] = { width: c.dimensions.width, height: c.dimensions.height };
        any = true;
      }
    }
    if (!any) return;
    setMeasuredById((prev) => {
      const changed = Object.entries(updates).some(([id, d]) => prev[id]?.width !== d.width || prev[id]?.height !== d.height);
      return changed ? { ...prev, ...updates } : prev;
    });
  }, []);
  const nodes = useMemo(
    () => layoutNodes.map((n) => (measuredById[n.id] ? { ...n, measured: measuredById[n.id] } : n)),
    [layoutNodes, measuredById]
  );

  const rfInstance = useRef(null);
  const containerRef = useRef(null);
  const onInit = useCallback((instance) => {
    rfInstance.current = instance;
  }, []);

  // Re-fit on container resize
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    let timer;
    const ro = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (el.clientWidth && el.clientHeight) rfInstance.current?.fitView(fitOpts);
      }, 120);
    });
    ro.observe(el);
    return () => {
      clearTimeout(timer);
      ro.disconnect();
    };
  }, []);

  // Re-fit when node count/layout changes
  useEffect(() => {
    if (nodes.length <= 1) rfInstance.current = null;
    else {
      const id = setTimeout(() => rfInstance.current?.fitView(fitOpts), 50);
      return () => clearTimeout(id);
    }
  }, [nodes.length]);

  const total = activity ? [...activity.counts.values()].reduce((sum, n) => sum + n, 0) : 0;
  return (
    <div className="flex h-[400px] w-full min-w-0 flex-col overflow-hidden rounded-[14px] lg-surface lg-pane-flow sm:h-[480px]">
      <div role="status" className="flex min-h-11 max-h-28 shrink-0 flex-wrap items-center gap-x-3 gap-y-1 overflow-y-auto border-b border-border px-3 py-2 text-xs text-text-muted">
        {!activity ? (
          <span>{activity === null ? "Disconnected" : "Connecting..."}</span>
        ) : (
          <>
            <span className="inline-flex items-center gap-1"><span>Providers</span><strong className="text-text-main tabular-nums">{activity.counts.size}</strong></span>
            <span className="inline-flex items-center gap-1"><span>Requests</span><strong className="text-text-main tabular-nums">{total}</strong></span>
            <span className="w-full sm:hidden" aria-hidden="true" />
            {layoutNodes.slice(1).filter(node => node.data.active || node.data.error).map(({ id, data }) => (
              <span key={id} className="inline-flex max-w-full items-center gap-1.5 rounded-lg bg-surface px-2 py-1 text-text-main">
                {data.error && <span className="text-red-500" aria-label="Error">!</span>}
                <bdi data-i18n-skip="true" className="truncate">{data.label}</bdi>
                {data.active && <strong className="text-primary tabular-nums">{data.count}</strong>}
              </span>
            ))}
          </>
        )}
      </div>
      <div ref={containerRef} className="min-h-0 flex-1">
      {displayed.length === 0 ? (
        <div className="h-full flex items-center justify-center text-text-muted text-sm">
          No providers connected
        </div>
      ) : (
        <ReactFlow
          dir="ltr"
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          fitView
          fitViewOptions={fitOpts}
          minZoom={0.1}
          maxZoom={2}
          onInit={onInit}
          proOptions={{ hideAttribution: true }}
          panOnDrag
          zoomOnScroll
          zoomOnPinch
          zoomOnDoubleClick
          preventScrolling={false}
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable={false}
        >
          <Controls showInteractive={false} orientation="horizontal" position="bottom-center" className="react-flow-controls-custom" />
          <MeasurementGuard />
        </ReactFlow>
      )}
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-3 border-t border-border px-3 py-2 text-[11px] text-text-muted">
        <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-4 rounded-full bg-gradient-to-r from-primary to-cyan-400" />Active</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-4 rounded-full bg-red-500" />Error</span>
        <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-4 rounded-full bg-border" />Idle</span>
      </div>
    </div>
  );
}

ProviderTopology.propTypes = {
  providers: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.string,
    provider: PropTypes.string,
    name: PropTypes.string,
  })),
  activity: PropTypes.shape({
    counts: PropTypes.instanceOf(Map).isRequired,
    errors: PropTypes.instanceOf(Set).isRequired,
    pulse: PropTypes.instanceOf(Set).isRequired,
  }),
};
