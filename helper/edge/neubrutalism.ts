
/** The lit edges of the style "Neubrutalism". Safari takes a filter from the page alone, so they are put there. look.css lays them over every drawing with data-ui-edge. */
const EDGES = `<svg id="ui-edges" width="0" height="0" style="position:absolute" aria-hidden="true">
<filter id="ui-edge" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="2" result="f"/><feFlood flood-color="#111111"/><feComposite in2="f" operator="in" result="o"/><feOffset in="o" dx="3" dy="3" result="s"/><feMerge><feMergeNode in="s"/><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="ui-edge-dark" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="2" result="f"/><feFlood flood-color="#F6F3E7"/><feComposite in2="f" operator="in" result="o"/><feOffset in="o" dx="3" dy="3" result="s"/><feMerge><feMergeNode in="s"/><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</svg>`;
const put = () => { if (!document.getElementById('ui-edges')) document.body.insertAdjacentHTML('beforeend', EDGES); };
if (typeof document !== 'undefined') { if (document.body) put(); else addEventListener('DOMContentLoaded', put); }
