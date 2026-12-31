
/** The lit edges of the style "Modern Dark". Safari takes a filter from the page alone, so they are put there. look.css lays them over every drawing with data-ui-edge. */
const EDGES = `<svg id="ui-edges" width="0" height="0" style="position:absolute" aria-hidden="true">
<filter id="ui-edge-dark" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feOffset in="SourceAlpha" dx="0" dy="1" result="o"/><feGaussianBlur in="o" stdDeviation="0" result="b"/><feComposite in="SourceAlpha" in2="b" operator="out" result="r"/><feFlood flood-color="#fff" style="flood-opacity:0.12"/><feComposite in2="r" operator="in" result="hi"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="hi"/></feMerge></filter>
</svg>`;
const put = () => { if (!document.getElementById('ui-edges')) document.body.insertAdjacentHTML('beforeend', EDGES); };
if (typeof document !== 'undefined') { if (document.body) put(); else addEventListener('DOMContentLoaded', put); }
