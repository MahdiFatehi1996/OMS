<template>
  <div class="oms-workflow">
    <svg viewBox="0 0 992 120" role="img" aria-labelledby="oms-workflow-title">
      <title id="oms-workflow-title">
        OMS workflow: interview, spec, tickets, build, review, optional polish, retro
      </title>
      <defs>
        <marker
          id="oms-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--vp-c-text-3)" />
        </marker>
      </defs>

      <g class="oms-node">
        <rect x="16" y="32" width="120" height="56" rx="12" />
        <text x="76" y="65">Interview</text>
      </g>
      <g class="oms-node">
        <rect x="156" y="32" width="120" height="56" rx="12" />
        <text x="216" y="65">Spec</text>
      </g>
      <g class="oms-node">
        <rect x="296" y="32" width="120" height="56" rx="12" />
        <text x="356" y="65">Tickets</text>
      </g>
      <g class="oms-node">
        <rect x="436" y="32" width="120" height="56" rx="12" />
        <text x="496" y="65">Build</text>
      </g>
      <g class="oms-node">
        <rect x="576" y="32" width="120" height="56" rx="12" />
        <text x="636" y="65">Review</text>
      </g>
      <g class="oms-node oms-node--optional">
        <rect x="716" y="32" width="120" height="56" rx="12" />
        <text x="776" y="57">Polish</text>
        <text class="oms-node__sub" x="776" y="73">optional</text>
      </g>
      <g class="oms-node">
        <rect x="856" y="32" width="120" height="56" rx="12" />
        <text x="916" y="65">Retro</text>
      </g>

      <g class="oms-arrow" aria-hidden="true">
        <line x1="140" y1="60" x2="152" y2="60" marker-end="url(#oms-arrow)" />
        <line x1="280" y1="60" x2="292" y2="60" marker-end="url(#oms-arrow)" />
        <line x1="420" y1="60" x2="432" y2="60" marker-end="url(#oms-arrow)" />
        <line x1="560" y1="60" x2="572" y2="60" marker-end="url(#oms-arrow)" />
        <line x1="700" y1="60" x2="712" y2="60" marker-end="url(#oms-arrow)" />
        <line x1="840" y1="60" x2="852" y2="60" marker-end="url(#oms-arrow)" />
      </g>
    </svg>
  </div>
</template>

<style scoped>
.oms-workflow {
  overflow-x: auto;
  padding: 0.5rem 0 1rem;
}

svg {
  display: block;
  width: 100%;
  min-width: 760px;
  height: auto;
}

.oms-node rect {
  fill: var(--vp-c-bg-soft);
  stroke: var(--vp-c-divider);
  stroke-width: 1.5;
}

.oms-node text {
  fill: var(--vp-c-text-1);
  font-family: var(--vp-font-family-base);
  font-size: 13px;
  font-weight: 600;
  text-anchor: middle;
}

.oms-node--optional rect {
  stroke: var(--oms-accent);
  stroke-dasharray: 5 4;
}

.oms-node--optional text {
  fill: var(--vp-c-text-2);
}

.oms-node__sub {
  font-size: 9px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.oms-arrow line {
  stroke: var(--vp-c-text-3);
  stroke-width: 1.5;
}
</style>
